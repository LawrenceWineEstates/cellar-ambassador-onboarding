# LWE Cellar Ambassador — Onboarding App

The ambassador-facing app. It outlines the program and commission structure,
then walks each ambassador through the required onboarding forms:

1. Ambassador profile
2. Cellar Ambassador Acknowledgment (5 terms + signature)
3. Commission Disclosure agreement
4. Direct Deposit authorization
5. Review → completion

On completion it shows a "what happens next" summary. There is no product
ordering here — clients use the separate Selections app for that.

## Run locally
```bash
npm install
npm run dev
```

## Host on Replit (via GitHub)
1. Unzip locally (don't upload the .zip itself to GitHub — it won't unpack).
2. Create a GitHub repo, **Add file → Upload files**, drag in everything.
3. In Replit: **Create → Import from GitHub**, paste the repo URL.
4. Press **Run**, then **Deploy** for a permanent URL.

Or import this .zip straight into Replit (it auto-unpacks zips).

## Notes
- Form data is in-browser only; it is not stored or transmitted. Connect a
  secure backend before live use, especially for the banking fields.
