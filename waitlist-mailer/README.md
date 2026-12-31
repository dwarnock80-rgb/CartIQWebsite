# CartIQ waiting-list emails

A scheduled, server-side companion for CartIQ's existing static website and managed PocketBase database. It sends two plain-text emails per **new, consent-recorded, unique email address**: an owner notification to `info@cartiq.tech` and a confirmation to the subscriber. Both use the existing CartIQ Hostinger mailbox, and replies go there. No database migration, public mail endpoint, browser credential or change to the existing contact form is required. The website remains usable if the mail service fails. Existing signups are not emailed retrospectively.

**Important:** committing this folder or redeploying the public website does not activate the mailer. The one-time steps below must be performed in the existing Hostinger account. Do not enable a schedule until the tests and private access checks succeed. Node.js 20+ and an SMTP-enabled `curl` executable must be available to the cron runtime. The managed PocketBase instance must allow HTTPS authentication and list requests from the host. These production conditions have not been verified. The job is intentionally kept outside the static deploy output (`dist/apps/web`); static hosting must not serve its configuration or state.

## 1. Create a restricted PocketBase service account

Open [the CartIQ PocketBase admin dashboard](https://cartiq.tech/_/) in your own browser. Sign in as a superuser. Back up or note the existing collection settings before changing rules.

1. Create a new **Auth collection** named `waitlist_mailers` (not a superuser). Keep public list, view, create, update, delete and manage rules locked. Enable email/password authentication only. Keep its auth rule unrestricted for existing authorised accounts (default empty rule); public creation is locked. Disable OAuth and OTP.
2. In that collection, manually create **one** service account. Use a dedicated identity, e.g. `waitlist-mailer@cartiq.tech` (it need not receive mail); use a long random password and mark its email verified. Copy the new record's 15-character ID. Do not use your PocketBase admin account.
3. In the **existing** `contact_submissions` collection, change only the List/Search API rule to the following (substitute the actual ID). This permits this one account to read the registrations created since a specified time, and no unauthenticated users. Set the date at or immediately before activation, using UTC and the shown PocketBase date format.

   ```
   @request.auth.collectionName = "waitlist_mailers" && @request.auth.id = "REPLACE_WITH_RECORD_ID" && created >= "2026-12-31 00:00:00.000Z"
   ```

   Do not open public list or view access. Keep view, update and delete locked for regular API users. Preserve the current public **Create** rule so the existing form can still save signups. If the existing configuration includes a legitimate service account that needs list access, preserve that access in the rule rather than replacing it blindly. Superusers continue to have access through the dashboard.
4. Review the public create rate limit in PocketBase settings before activating; add a narrow per-client limit to POST requests to `/api/collections/contact_submissions/records` if supported (e.g. 5 requests/minute/IP). Do not apply it to unrelated routes. The mailer also caps total send attempts, but rate limiting creation protects both the mailbox and database from abusive public submissions. If spam is observed, pause the cron and consider a server-verified anti-bot challenge.
5. Test anonymously (a guest must see no subscriber records; a locked endpoint/empty result is fine) and via the restricted service account after activation. Do not expose the database to anonymous readers just to make a test pass.

The current signup form writes a versioned consent marker. The worker only recognises the exact current marker; if future form consent wording changes, deliberately update this worker's recognised marker after reviewing the new wording. It is not a newsletter signup or a subscription.

## 2. Install privately on Hostinger

Use SSH (or File Manager for the uploads) from your own browser/device. From Hostinger's dashboard for cartiq.tech, locate the account home directory and confirm that Node 20+ and curl with the `smtps` protocol are available. On a Node.js web hosting site the dashboard normally shows a prefilled Node executable such as `/opt/alt/alt-nodejs22/root/bin/node`. Use the actual path and version for your plan.

Create a permanent **private** folder outside the site's public_html/document root and outside the replaceable build output; for example:

```sh
mkdir -m 700 "$HOME/domains/cartiq.tech/waitlist-mailer"
cd "$HOME/domains/cartiq.tech/waitlist-mailer"
```

Copy the two files `mailer.mjs` and `config.example.json` from this GitHub folder into the private directory. You can download them via GitHub and upload with File Manager. No package installation is needed. Create a private config from the example:

```sh
cp config.example.json config.json
chmod 600 config.json
```

Edit `config.json` locally on the server (e.g. `nano config.json` or Hostinger's private file editor), filling in the dedicated PocketBase identity/record ID/password and the **mailbox's** SMTP password (not the hPanel password). The SMTP username is fixed to `info@cartiq.tech`, using `smtp.hostinger.com:465` over TLS. Verify that this mailbox is active and supports SMTP. If your account uses a different mail product, verify the SMTP parameters before using this job.

Never put the populated configuration, state or passwords into GitHub, public_html, build output, shell command arguments, cron arguments or chat. The secrets file is readable only by its owner. The worker refuses to run if its directory or config/state has broader permissions. Keep a secure private backup of the state file because it prevents duplicate deliveries; never recreate it merely to fix a failed run.

## 3. Test and activate

Run from the private folder, substituting the actual Node executable if `node` isn't the right command:

```sh
node --version
curl --version
node mailer.mjs --check
node mailer.mjs --test
node mailer.mjs --init
```

- `--check` authenticates against PocketBase and performs a list query but does not send emails. A mismatched list rule can silently return zero items; this check alone cannot prove that the account can read a registration.
- `--test` sends **both** sample emails to your own CartIQ mailbox, with [TEST] in each subject. Check their content and receipt (including spam); SMTP acceptance alone does not establish inbox delivery. It does not create a waiting-list record or contact any subscriber.
- `--init` creates a one-time activation timestamp and private mail ledger. It will not overwrite an existing ledger. Signups earlier than activation are intentionally excluded. The ledger records HMACs of emails, record references, delivery states and attempts—not raw addresses or names.
- After init, sign up from [the actual waiting-list form](https://cartiq.tech/#waiting-list) using a different email address you control that has never registered. Confirm that the record appears in PocketBase.
- Run `node mailer.mjs --run`. Verify that both emails arrive. Run again; no new copies should arrive. Run `node mailer.mjs --status` to see anonymous counts of sent, retrying or review-required messages. Check that the guest list request still reveals no registrations.

Set up a **Cron Job** in Hostinger: Websites → Manage cartiq.tech → Advanced → Cron Jobs. Use the Node.js/pre-filled command option if offered, otherwise Custom with the full Node executable and script path. For example (replace the username and Node executable with the true values):

```sh
/opt/alt/alt-nodejs22/root/bin/node /home/u123456789/domains/cartiq.tech/waitlist-mailer/mailer.mjs --run
```

Schedule for every five minutes (`*/5 * * * *`); if the plan imposes a longer interval choose the shortest allowed interval. The job is short-running, not an always-on worker. New signups will normally receive the emails within one interval, rather than immediately on form submission. The job is independent of the browser. If there is no usable Node CLI/cron runtime on the existing plan, leave the schedule disabled and investigate with Hostinger; do not convert or overwrite the live website just to enable emails.

Use **Run now** in the cron dashboard and check the output, then verify a second real controlled signup through the scheduled job. Check that the website can still create registrations.

## 4. Operation, failures and opt-outs

- The script does not send to old registrations or records without the current consent marker. Repeated signups with the same case-insensitive email send only one owner notification and one confirmation.
- An owner failure never stops the subscriber attempt. Successful sends are recorded independently; safe connection/auth failures retry after 15 minutes, up to three attempts. Ambiguous delivery outcomes are quarantined for review instead of risking duplicate sends. SMTP acceptance is not proof of inbox delivery.
- The worker writes a durable attempt marker before sending; if the process dies after the marker, that email is marked for review on the next run. Review entries can be located privately by their `recordId` in state.json using the PocketBase admin. If the cron stops unexpectedly and leaves .run.lock, first verify there is no running job before removing the stale lock. Do not reset the ledger.
- Limits: 20 individual email attempts per run and 80 per UTC day; if a backlog develops, check cron output and abuse indicators. A single exclusive lock prevents overlapping sends. No subscriber names, addresses, passwords, or mail contents are written to cron output.
- Owner notification includes name, email, mapped area of interest, and registration reference. The subscriber receives a generic confirmation, not a copy of submitted personal information, and can reply or email info@cartiq.tech to unsubscribe.
- For an unsubscribe, promptly remove or suppress the subscriber in PocketBase and any launch mailing list, and keep minimal suppression evidence as appropriate. Removing a waiting-list record prevents subsequent dispatch from that source; a mail already being sent cannot be recalled. The ledger also prevents repeat confirmations to the same address. If someone actively re-subscribes after opting out and wants a new confirmation, check consent and handle that manually.
- On launch, retire the cron when no longer needed. Follow the existing waiting-list privacy policy and remove state/credentials once no longer needed for delivery or opt-out handling. Do not reset the ledger while the job is active.
- Updates: replace only the worker source in the private folder; retain the private configuration, activation timestamp and ledger. No changes to website build or existing records are needed.

## Local tests

```sh
node --test waitlist-mailer/mailer.test.mjs
```

The tests cover relevant consent/activation filtering, two separate deliveries, case-insensitive duplicate suppression across runs, retries, ambiguous failures/crashes, mail caps and safe plain-text email construction. They use fake records and a mock mail transport, not the live service.

References: [Hostinger cron jobs](https://www.hostinger.com/support/1583465-how-to-set-up-a-cron-job-at-hostinger/), [Node cron jobs](https://www.hostinger.com/support/how-to-run-cron-jobs-for-node-js-websites-at-hostinger/), [Hostinger SMTP settings](https://www.hostinger.com/support/1575756-how-to-get-email-account-configuration-details-for-hostinger-email/), [PocketBase API rules](https://pocketbase.io/docs/api-rules-and-filters/).
