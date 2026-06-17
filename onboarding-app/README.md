# LWE Cellar Ambassador — Onboarding App

The ambassador-facing app. It outlines the program and commission structure,
then walks each ambassador through onboarding:

1. Ambassador profile
2. Cellar Ambassador Acknowledgment (5 terms + signature)
3. Commission Disclosure agreement
4. Direct Deposit — handled on a **separate secure form** (no bank details are
   entered into or stored by this app)
5. Review → completion

On completion, the **non-sensitive** summary (everything except banking) is sent
by email via a Netlify Function + Resend. Banking details go only to the secure
direct-deposit form.

## Run locally
```bash
npm install
npm run dev
```
Note: the onboarding email is sent by a Netlify Function, which does not run
under plain `npm run dev`. To exercise it locally, use the Netlify CLI:
`npm i -g netlify-cli` then `netlify dev`.

## Host on Netlify via GitHub
1. Push this project to a GitHub repo (upload the unzipped files, not the .zip).
2. Netlify → **Add new site → Import an existing project → GitHub**, pick the repo.
3. Build settings auto-fill from `netlify.toml` (build `npm run build`, publish
   `dist`, Node 20, functions in `netlify/functions`). Deploy.

## Required configuration

### 1. Resend (onboarding summary email)
In Netlify → **Site settings → Environment variables**, add:
- `RESEND_API_KEY` — your Resend API key
- `ONBOARDING_NOTIFY_EMAIL` — where summaries are sent (e.g. ops@yourdomain.com)
- `ONBOARDING_FROM_EMAIL` — a **verified** Resend sender, e.g.
  `Cellar Ambassadors <onboarding@yourdomain.com>`

Verify your sending domain in the Resend dashboard first, or the send will fail.
The API key lives only in Netlify's environment — never in the app bundle.

### 2. Secure direct-deposit form
In `src/App.jsx`, set `DIRECT_DEPOSIT_FORM_URL` to your secure banking form
(a RedChirp form or similar), the same pattern used for orders in the client app.

## Security notes
- Bank/routing numbers are never collected or stored by this app; they go only to
  the secure form. The email function also strips any banking-looking fields
  defensively.
- The function endpoint is public. For production, consider adding a shared-secret
  header, a captcha/honeypot, or Netlify rate limiting to prevent abuse.
- The remaining onboarding fields (name, contact, signature) are emailed; if your
  compliance needs require encrypting those too, route them to a secure form
  instead of email.
