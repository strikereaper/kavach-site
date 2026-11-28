# Kavach website

Static marketing site for Kavach, built with [Astro](https://astro.build). Every page is plain HTML and CSS at build time. The only JavaScript is the small amount needed for the interactive demos and the pilot form.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs the static site to dist/
npm run check-links
```

Needs Node 22 or newer.

## Where things live

| What you want to change | File |
| --- | --- |
| Text and layout of a page | `src/sections/<page>.html` (`index`, `relay`, `voice`, `vision`, `dpdp`, `pilot`) |
| Page title, description, footer lines | `src/sections/meta.json` |
| Interactive demos and their data (industries, languages, benchmark, form) | `src/logic/<page>.js` |
| Header, Products menu, footer | `src/layouts/Base.astro` and `src/data/site.ts` |
| Colours and animations | `src/styles/site.css` |
| Where demo requests are emailed | `src/config.ts` |

The section files are plain HTML. A few extras:

- `href="~/voice/"` links inside the site. They work on GitHub Pages and on a custom domain.
- `{{name}}`, `<sc-for>` and `<sc-if>` read values from the page's logic file.
- `<!--island:name-->` marks a part that updates in the browser when someone clicks a demo.

### Design rules

- **Indigo `#1E2C6B` means protected:** redaction bars, tokens, the primary button.
- **Vermilion `#C2410C` / `#9A3412` means detected or needs attention:** raw PII highlights, the stamp, step numbers, focus rings.
- **Khadi `#F4F1E8` is the ground.**
- **One primary action site-wide:** "Book a demo".
- **Copy style:** no em dashes.

## The demo request form

"Send request" emails the request to `pii.kavach@gmail.com` through [FormSubmit](https://formsubmit.co), a free form-to-email relay that needs no account.

- **One-time activation:** the first request sends an activation email to that inbox. Click the link in it, then resend the test request.
- **Hide the address:** after activation, FormSubmit gives you a random alias. Put it in `formEndpoint` in `src/config.ts`, so the address isn't in the page source and attracts less spam.
- **Fallback:** if the relay is down or not yet activated, the button opens the visitor's email app with the request filled in, as in the design.

## Publishing

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`. Pull requests are built and link-checked but not deployed.

**First-time setup:** in the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. The site will then be at `https://<user>.github.io/<repo>/`.

**Custom domain:** add it under **Settings → Pages → Custom domain** and point a DNS `CNAME` at `<user>.github.io`. The workflow picks up the new address automatically, so no code change is needed.

## Before going live

- [ ] Activate FormSubmit (see above) with a test request from the live site.
- [ ] Replace `[LINK TO TEST METHOD]` on the home page (`src/sections/index.html`).
- [ ] Quarterly: check the DPDP dates, benchmark numbers and pricing are still current.

## Browser support

The scroll-linked animations (section reveals, drawing lines, benchmark bars, the reading-progress bar) use CSS scroll timelines. These work in Chrome, Edge and Safari 26 and later. Other browsers, and visitors with reduced motion turned on, see each section in its finished state.

Fonts are self-hosted through Fontsource, so visitors' browsers make no requests to Google or any other third party.
