// ═══════════════════════════════════════════════════════════════════════════════
// What search engines and link previews read: the site's address, each page's
// title and description, and the page text present before JavaScript runs.
// Used by the build (vite.config.js) and by the app when it changes page.
// Moving to another domain: see docs/SEO.md.
// ═══════════════════════════════════════════════════════════════════════════════

import { SECTIONS, FEATURES_HEADING, FEATURES_INTRO } from "../data/featuresContent.js";

export const SITE_URL = "https://cephalometry-studio.vercel.app";

export const HOME_HEADING = ["Free Online", "Cephalometric Analysis"];
export const HOME_INTRO = "Trace cephalograms by hand or with AI, measure and compare them with norms, and export reports. Everything runs in your browser.";

export const PAGES = {
  "/": {
    title: "Free Online Cephalometric Analysis | Cephalometry Studio",
    description: "Free cephalometric analysis in your browser: AI landmark detection, Steiner, Ricketts, McNamara and Downs analyses, norms, PDF reports and research statistics.",
  },
  "/features": {
    title: "Cephalometric Tracing and Research Features | Cephalometry Studio",
    description: "What Cephalometry Studio does: AI cephalometric tracing, DICOM import and calibration, custom measurements, reliability and growth studies, and PDF reports.",
  },
};

const DISCLAIMER = "For research and education. Not approved or cleared for clinical diagnosis or treatment planning.";

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function structuredData() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Cephalometry Studio",
    url: `${SITE_URL}/`,
    description: PAGES["/"].description,
    image: `${SITE_URL}/og-image.png`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  }).replace(/</g, "\\u003c");
}

function headTags(path) {
  const { title, description } = PAGES[path];
  const url = SITE_URL + path;
  const image = `${SITE_URL}/og-image.png`;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="Cephalometry Studio" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(path === "/" ? [`<script type="application/ld+json">${structuredData()}</script>`] : []),
  ].join("\n    ");
}

// Shown under the loading screen until the app takes over (and to anyone without
// JavaScript). It says what the app's own page says, never anything else.
function bodyText(path) {
  if (path === "/features") {
    return `<h1>${esc(FEATURES_HEADING.join(" "))}</h1>
        <p>${esc(FEATURES_INTRO)}</p>
        ${SECTIONS.map(s => `<h2>${esc(s.title)}</h2>
        <p>${esc(s.lede)}</p>
        ${s.items.map(([, title, text]) => `<h3>${esc(title)}</h3><p>${esc(text)}</p>`).join("\n        ")}`).join("\n        ")}
        <p>${esc(DISCLAIMER)}</p>
        <p><a href="/">Open Cephalometry Studio</a></p>`;
  }
  return `<h1>${esc(HOME_HEADING.join(" "))}</h1>
        <p>${esc(HOME_INTRO)}</p>
        <ul>${SECTIONS.map(s => `<li>${esc(s.title)}</li>`).join("")}</ul>
        <p>${esc(DISCLAIMER)}</p>
        <p><a href="/features">Explore all features</a> · <a href="/privacy.html">Privacy</a></p>`;
}

const between = (html, name, content) => {
  const re = new RegExp(`(<!--seo:${name}-->)[\\s\\S]*?(<!--/seo:${name}-->)`);
  if (!re.test(html)) throw new Error(`index.html is missing the seo:${name} markers`);
  return html.replace(re, (_, open, close) => `${open}\n    ${content}\n    ${close}`);
};

// index.html filled in for one page. Safe to run again on its own output.
export const renderPage = (html, path) => between(between(html, "head", headTags(path)), "body", bodyText(path));

// Keeps the open tab's title and address tags right when the app changes page.
export function applyPageMeta(path) {
  const page = PAGES[path];
  if (!page) return;
  document.title = page.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + path);
}
