import test from 'node:test';
import assert from 'node:assert/strict';
import { newState, dispatch, getEligible, compose, mime, validEmail, classifyCurl } from './mailer.mjs';

const now = Date.parse('2026-12-31T13:00:00Z');
const row = (patch = {}) => ({ id: 'testsignup00001', email: 'test@example.org', name: 'Test shopper',
  help_needed: 'feedback', message: 'Selected interest: Price comparisons | Launch and early-access email consent v1 (2026-12-31)',
  created: '2026-12-31 13:01:00.000Z', ...patch });
const job = (state, rows, send, at = now + 120000, persist = () => {}) =>
  dispatch({ state, records: rows, send, now: at, persist });

test('only future, valid, consent-recorded registrations are eligible', () => {
  const start = newState(now).activation;
  assert(getEligible(row(), start));
  for (const patch of [{created:'2026-12-30 13:01:00.000Z'}, {email:'x@example.org\nBcc: attacker@example.org'},
    {message:'Selected interest: Price comparisons'}, {help_needed:'unknown'}, {id:'invalid'},
    {name:' '}, {email:'not-an-email'}]) assert.equal(getEligible(row(patch),start), false);
  assert(!validEmail('x@example.org\r\nBcc: x@example.org'));
});
test('two independent deliveries, correct recipients, labelled interest and no duplicate sends', async () => {
  const state = newState(now), sent = [];
  const send = async m => { sent.push(m); return 'sent'; };
  const snapshots = [];
  const result = await job(state, [row(), row({email:'Test@Example.org'})], send, now + 120000, s => snapshots.push(JSON.stringify(s)));
  assert.equal(result.delivered, 2);
  assert.equal(sent[0].to, 'info@cartiq.tech');
  assert.match(sent[0].body, /Price comparisons/);
  assert.match(sent[0].body, /test@example.org/);
  assert.equal(sent[1].to,'test@example.org');
  assert.match(sent[1].body, /unsubscribe/);
  assert.match(sent[1].body, /not started a subscription/);
  assert(snapshots[0].includes('"sending"'));
  assert(!JSON.stringify(state).includes('test@example.org'));
  const second = await job(JSON.parse(JSON.stringify(state)), [row()], send);
  assert.equal(second.attempted, 0);
});
test('an independent failure never duplicates the successful email', async () => {
  const state = newState(now), attempts = [];
  const send = async m => { attempts.push(m.to); return m.to === 'test@example.org' ? 'retry' : 'sent'; };
  await job(state,[row()],send);
  assert.deepEqual(attempts,['info@cartiq.tech','test@example.org']);
  await job(state,[row()],send,now+180000);
  assert.equal(attempts.length,2);
  await job(state,[row()], async m => { attempts.push(m.to); return 'sent'; }, now+20*60000);
  assert.deepEqual(attempts,['info@cartiq.tech','test@example.org','test@example.org']);
});
test('ambiguous failure is quarantined; other delivery proceeds', async () => {
  const state = newState(now), send = async m => m.to === 'info@cartiq.tech' ? 'review' : 'sent';
  let result = await job(state,[row()],send);
  assert.equal(result.review,1); assert.equal(result.delivered,1);
  result = await job(state,[row()],async()=>{throw Error('should not send again')});
  assert.equal(result.attempted,0);
});
test('crash during a send requires review, not a duplicate', async () => {
  const state = newState(now);
  let checkpoint;
  await assert.rejects(job(state,[row()],async()=>{throw Error('SMTP')},now+120000,s=>{
    checkpoint = JSON.parse(JSON.stringify(s)); throw Error('simulated crash after durable attempt marker');
  }));
  const sent=[];
  const stats=await job(checkpoint,[row()],async m=>{sent.push(m.to);return 'sent';});
  assert.equal(stats.review,1); assert.deepEqual(sent,['test@example.org']);
});
test('old signups, absent consent and unrecognised interest do not trigger mail', async()=>{
  const stats=await job(newState(now),[row({created:'2026-12-30 13:00:00.000Z'}), row({message:'Legacy message'}),row({help_needed:'junk'})],async()=>{throw Error('must not send')});
  assert.equal(stats.skipped,3); assert.equal(stats.attempted,0);
});
test('run and daily mail caps, and next-day reset',async()=>{
  const state=newState(now);
  const records=Array.from({length:60},(_,i)=>row({id:'testsignup'+String(i).padStart(5,'0'),email:'test'+i+'@example.org'}));
  for(let n=0;n<4;n++){
    const stats=await job(state,records,async()=> 'sent');
    assert.equal(stats.attempted,20);
  }
  assert.equal((await job(state,records,async()=> 'sent')).attempted,0);
  assert.equal((await job(state,records,async()=> 'sent',now+86400000)).attempted,20);
});
test('email body MIME encoded; user input excluded from headers and subscriber copy',()=>{
  const id='f'.repeat(64)+'.subscriber';
  const mail=compose(row({name:'Test\nBcc: evil@example.org'}),'subscriber',id);
  const raw=mime(mail,now);
  assert.match(raw,/^From: CartIQ <info@cartiq.tech>/);
  assert(!raw.includes('evil@example.org'));
  assert.match(raw,/List-Unsubscribe: <mailto:info@cartiq.tech\?subject=unsubscribe>/);
  const body=Buffer.from(raw.split('\r\n\r\n')[1].replace(/\r\n/g,''),'base64').toString('utf8');
  assert.equal(body,mail.body);
  assert.equal(classifyCurl(0),'sent'); assert.equal(classifyCurl(7),'retry');
  assert.equal(classifyCurl(28),'review');
});
