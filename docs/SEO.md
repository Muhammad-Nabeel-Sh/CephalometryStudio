# Search engines

The site's address, page titles, descriptions and pre-JavaScript text live in `src/lib/seo.js`. The build fills them into `index.html` (between the `<!--seo:…-->` markers) and writes a second page, `features.html`, which `vercel.json` serves at `/features`. The features text itself is in `src/data/featuresContent.js`, shared with the app's Features page.

- **Adding a page:** add it to `PAGES` and `bodyText` in `seo.js`, emit it in `vite.config.js`, add a rewrite in `vercel.json`, and list it in `public/sitemap.xml`. Any address without a file or a rewrite returns `404.html` with status 404.
- **The text must match the app.** What crawlers read before JavaScript has to say what the app's page says.
- **Tests:** `src/test/seo.test.js` fails if any of these files disagree about the address.

## Google Search Console

1. Sign in at <https://search.google.com/search-console> and add a **URL prefix** property for the site's address.
2. Choose **HTML tag** and put the tag in `index.html`, above the `<!--seo:head-->` marker. Keep it there after verification.
3. Submit `sitemap.xml` under **Sitemaps**.
4. Request indexing for `/` and `/features` with **URL Inspection**.

## Moving to a custom domain

1. Users' cases are stored per address. Ask them to back up or sync **before** the old address starts redirecting.
2. Change `SITE_URL` in `src/lib/seo.js`, then the address in `public/robots.txt`, `public/sitemap.xml`, `public/privacy.html` and `public/contribute.html`. The tests list anything missed.
3. Add the new address to the Google OAuth client's authorised JavaScript origins (`docs/GOOGLE_DRIVE_SETUP.md`).
4. Add the new domain to Search Console and use its **Change of address** option if it is offered.
