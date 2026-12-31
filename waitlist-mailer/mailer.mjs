/**
 * CartIQ waiting-list email job. Runs on the host, never in the frontend.
 * Node 20+ and an SMTP-enabled curl binary; no npm dependencies.
 */
import { readFileSync, writeFileSync, renameSync, openSync, closeSync, unlinkSync, statSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHmac, randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const ORIGIN = 'https://cartiq.tech';
const MAILBOX = 'info@cartiq.tech';
const SMTP = 'smtps://smtp.hostinger.com:465';
const CONSENT = 'Launch and early-access email consent v1 (2026-12-31)';
const INTERESTS = Object.freeze({
  general_inquiry: 'Grocery spending insights',
  technical_support: 'Price inflation tracking',
  billing: 'Budgeting help',
  feedback: 'Price comparisons',
  other: 'Family shopping analysis',
});
const MAX_ATTEMPTS_PER_RUN = 20;
const MAX_ATTEMPTS_PER_DAY = 80;
const MAX_SAFE_RETRIES = 3;
const RETRY_DELAY = 15 * 60 * 1000;

// Only plain ASCII mailbox addresses are accepted, never arbitrary header syntax.
export function validEmail(value) {
  return typeof value === 'string' && value.length <= 254 &&
    /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i.test(value) &&
    !value.includes('..') && !/[\r\n]/.test(value);
}
const digest = (key, email) => createHmac('sha256', key).update(email.trim().toLowerCase()).digest('hex');
const pbDate = ms => new Date(ms).toISOString().replace('T', ' ');
const utcDay = ms => new Date(ms).toISOString().slice(0, 10);

export function newState(now = Date.now()) {
  return { version: 1, activation: new Date(now).toISOString(), key: randomBytes(32).toString('hex'), days: {}, recipients: {} };
}
export function getEligible(record, activation) {
  if (!record || !validEmail(record.email) || !Object.hasOwn(INTERESTS, record.help_needed) ||
      typeof record.name !== 'string' || !record.name.trim() || record.name.length > 200 ||
      typeof record.message !== 'string' || !record.message.endsWith(' | ' + CONSENT) ||
      !/^[a-z0-9]{15}$/i.test(record.id ?? '')) return false;
  const ms = Date.parse(record.created?.replace(' ', 'T'));
  return Number.isFinite(ms) && ms >= Date.parse(activation);
}

export function compose(record, kind, messageId) {
  const name = record.name.replace(/[\r\n\u0000-\u001f\u007f]/g, ' ').trim();
  const address = record.email.trim();
  if (kind === 'owner') return {
    to: MAILBOX, subject: 'CartIQ waiting list: new signup',
    body: ['A new person has joined the CartIQ waiting list.', '', 'Name: ' + name, 'Email: ' + address,
      'Area of interest: ' + INTERESTS[record.help_needed], 'Registration: ' + record.created,
      'Reference: ' + record.id, '', 'Manage waiting-list registrations: https://cartiq.tech/_/'].join('\n'),
    messageId,
  };
  return {
    to: address, subject: "You're on the CartIQ waiting list!",
    body: ['Hello,', '', 'Thanks for joining the CartIQ waiting list. We have saved your registration.',
      'We will let you know when CartIQ launches and may invite you to try early access.',
      '', 'You do not need to do anything else, and you have not started a subscription.',
      '', 'If you change your mind, simply reply to this email or email info@cartiq.tech to unsubscribe.',
      '', 'Thanks,', 'CartIQ', 'https://cartiq.tech/', 'Privacy policy: https://cartiq.tech/privacy-policy/'].join('\n'),
    messageId, unsubscribe: true,
  };
}

export function mime(mail, now = Date.now()) {
  if (!validEmail(mail.to) || !/^[a-f0-9]{64}\.(owner|subscriber)(\.test)?$/.test(mail.messageId)) throw Error('Invalid mail metadata');
  const encoded = Buffer.from(mail.body, 'utf8').toString('base64').match(/.{1,76}/g).join('\r\n');
  return [
    'From: CartIQ <' + MAILBOX + '>', 'To: <' + mail.to + '>', 'Reply-To: ' + MAILBOX,
    'Subject: ' + mail.subject, 'Date: ' + new Date(now).toUTCString(),
    'Message-ID: <' + mail.messageId + '@cartiq.tech>',
    ...(mail.unsubscribe ? ['List-Unsubscribe: <mailto:info@cartiq.tech?subject=unsubscribe>'] : []),
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', encoded, '',
  ].join('\r\n');
}

// Error codes known to occur before SMTP DATA acceptance. All ambiguous failures
// require human review, since automatically resending might deliver two copies.
export function classifyCurl(code) {
  return code === 0 ? 'sent' : [5, 6, 7, 35, 51, 60, 67].includes(code) ? 'retry' : 'review';
}
export function smtpSend(mail, config, dir) {
  const tmp = mkdtempSync(join(dir, '.smtp-'));
  try {
    const path = join(tmp, 'message.eml');
    writeFileSync(path, mime(mail), { mode: 0o600, flag: 'wx' });
    // The SMTP password stays off the process command line and out of logs.
    const quote = value => '"' + value.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
    const creds = 'user = ' + quote(MAILBOX + ':' + config.smtpPassword) + '\n';
    const result = spawnSync('curl', [
      '--disable', '--config', '-', '--silent', '--show-error', '--connect-timeout', '10',
      '--max-time', '25', '--url', SMTP, '--ssl-reqd', '--mail-from', MAILBOX,
      '--mail-rcpt', mail.to, '--upload-file', path,
    ], { input: creds, timeout: 30000, encoding: 'utf8', maxBuffer: 65536 });
    return classifyCurl(result.status);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

async function api(path, options = {}) {
  let response;
  try { response = await fetch(ORIGIN + path, { ...options, redirect: 'error', signal: AbortSignal.timeout(20000) }); }
  catch { throw Error('PocketBase request failed (connection or timeout)'); }
  if (!response.ok) throw Error('PocketBase request failed (HTTP ' + response.status + ')');
  try { return await response.json(); } catch { throw Error('PocketBase returned invalid JSON'); }
}
export async function authenticate(config) {
  const data = await api('/api/collections/waitlist_mailers/auth-with-password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identity: config.pbIdentity, password: config.pbPassword }),
  });
  if (typeof data.token !== 'string' || data.record?.collectionName !== 'waitlist_mailers' ||
      data.record?.id !== config.pbRecordId) throw Error('Unexpected PocketBase service account');
  return data.token;
}
export async function* fetchRecords(token, start, now = Date.now()) {
  const lower = pbDate(Date.parse(start));
  const upper = pbDate(now);
  for (let page = 1; page <= 100; page++) {
    const query = new URLSearchParams({
      page: String(page), perPage: '100', sort: 'created,id',
      filter: 'created >= "' + lower + '" && created <= "' + upper + '"',
      fields: 'id,name,email,help_needed,message,created',
    });
    const result = await api('/api/collections/contact_submissions/records?' + query, {
      headers: { Authorization: token },
    });
    if (!Array.isArray(result.items) || !Number.isInteger(result.totalPages)) throw Error('Unexpected PocketBase list response');
    yield* result.items;
    if (page >= result.totalPages || result.items.length === 0) return;
  }
  throw Error('List scan exceeded safety limit; investigate backlog');
}

// State contains only HMACs of addresses, status counts and timestamps, not names
// or email addresses. It is written BEFORE and AFTER each SMTP attempt.
export async function dispatch({ records, state, persist, send, now = Date.now() }) {
  let attempted = 0, delivered = 0, review = 0, skipped = 0;
  const day = utcDay(now);
  state.days[day] ??= 0;
  // Only retain the current day's counter.
  for (const old of Object.keys(state.days)) if (old !== day) delete state.days[old];
  for await (const record of records) {
    if (attempted >= MAX_ATTEMPTS_PER_RUN || state.days[day] >= MAX_ATTEMPTS_PER_DAY) break;
    if (!getEligible(record, state.activation)) { skipped++; continue; }
    const key = digest(state.key, record.email);
    const entry = state.recipients[key] ??= {};
    for (const kind of ['owner', 'subscriber']) {
      if (attempted >= MAX_ATTEMPTS_PER_RUN || state.days[day] >= MAX_ATTEMPTS_PER_DAY) break;
      const status = entry[kind] ??= { attempts: 0 };
      if (status.status === 'sending') {
        // A prior process died mid-send: do not blindly send the same email again.
        status.status = 'review'; persist(state); review++; continue;
      }
      if (status.status === 'sent' || status.status === 'review' ||
          (status.status === 'retry' && now < status.nextAt)) continue;
      status.status = 'sending'; status.recordId = record.id; status.attempts++; status.updated = new Date(now).toISOString();
      state.days[day]++; attempted++;
      persist(state);
      let result;
      try { result = await send(compose(record, kind, key + '.' + kind)); } catch { result = 'review'; }
      if (result === 'sent') { status.status = 'sent'; delivered++; }
      else if (result === 'retry' && status.attempts < MAX_SAFE_RETRIES) {
        status.status = 'retry'; status.nextAt = now + RETRY_DELAY;
      } else { status.status = 'review'; review++; }
      persist(state);
    }
  }
  return { attempted, delivered, review, skipped };
}

function privateDirectory(dir) {
  if (/\/(public_html|public|www|dist)(\/|$)/i.test(dir)) throw Error('Mailer files must be outside the public website directory');
  if (statSync(dir).mode & 0o077) throw Error('Set private mailer directory permissions to 700');
}
function privateJSON(path) {
  if (statSync(path).mode & 0o077) throw Error('Set private JSON file permissions to 600');
  return JSON.parse(readFileSync(path, 'utf8'));
}
function configFrom(dir) {
  const config = privateJSON(join(dir, 'config.json'));
  if (!validEmail(config.pbIdentity) || !/^[a-z0-9]{15}$/i.test(config.pbRecordId ?? '') ||
      ![config.pbPassword, config.smtpPassword].every(x => typeof x === 'string' && x.length >= 8 && !/[\r\n\u0000]/.test(x)) ||
      config.pbIdentity === MAILBOX) throw Error('Incomplete configuration: use a dedicated PocketBase service identity');
  return config;
}
function writeState(path, state) {
  const tmp = path + '.tmp-' + randomBytes(8).toString('hex');
  writeFileSync(tmp, JSON.stringify(state, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
  renameSync(tmp, path);
}
function loadState(path) {
  const state = privateJSON(path);
  if (state.version !== 1 || !Number.isFinite(Date.parse(state.activation)) ||
      !/^[a-f0-9]{64}$/.test(state.key) || !state.days || !state.recipients) throw Error('Invalid state; do not recreate it');
  return state;
}
async function main() {
  const mode = process.argv[2] ?? '--run';
  if (!['--init', '--check', '--test', '--run', '--status'].includes(mode)) throw Error('Unknown command');
  const dir = HERE, path = join(dir, 'state.json'), lock = join(dir, '.run.lock');
  privateDirectory(dir);
  let fd;
  try { fd = openSync(lock, 'wx', 0o600); } catch { throw Error('Job already running or a stale lock needs investigation'); }
  try {
    if (mode === '--status') {
      const state = loadState(path);
      const statuses = {};
      for (const entry of Object.values(state.recipients)) for (const v of Object.values(entry)) {
        statuses[v.status] = (statuses[v.status] ?? 0) + 1;
      }
      console.log(JSON.stringify({ activation: state.activation, statuses, attemptsToday: state.days[utcDay(Date.now())] ?? 0 }));
      return;
    }
    const config = configFrom(dir);
    const tools = spawnSync('curl', ['--disable', '--version'], { encoding: 'utf8', timeout: 5000 });
    if (tools.status !== 0 || !/Protocols: .*\bsmtps\b/.test(tools.stdout)) throw Error('curl must support SMTPS');
    const token = await authenticate(config);
    if (mode === '--init') {
      if (existsSync(path)) throw Error('Already initialised; keep the existing state');
      // Ensure collection access is possible, without sending or exposing records.
      for await (const _ of fetchRecords(token, new Date().toISOString())) break;
      const state = newState();
      writeState(path, state);
      console.log('Initialised at ' + state.activation + '; older signups are excluded');
      return;
    }
    if (mode === '--check') {
      let count = 0;
      const start = existsSync(path) ? loadState(path).activation : new Date().toISOString();
      for await (const _ of fetchRecords(token, start)) count++;
      console.log('Database authentication and list request OK; queried records: ' + count + '. No email was sent.');
      return;
    }
    if (mode === '--test') {
      const fake = { id: 'testsignup00001', name: 'CartIQ test', email: MAILBOX, help_needed: 'feedback', created: new Date().toISOString() };
      const key = randomBytes(32).toString('hex');
      // Both test messages go only to the CartIQ mailbox.
      for (const kind of ['owner', 'subscriber']) {
        const mail = compose(fake, kind, key + '.' + kind + '.test');
        mail.subject = '[TEST] ' + mail.subject;
        const result = smtpSend(mail, config, dir);
        console.log(kind + ' test: ' + result);
        if (result !== 'sent') process.exitCode = 1;
      }
      return;
    }
    const state = loadState(path);
    const stats = await dispatch({ records: fetchRecords(token, state.activation), state,
      persist: s => writeState(path, s), send: mail => smtpSend(mail, config, dir) });
    console.log(JSON.stringify(stats));
    if (stats.review) process.exitCode = 1;
  } finally { closeSync(fd); unlinkSync(lock); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error('CartIQ mailer: ' + error.message); process.exitCode = 1; });
}
