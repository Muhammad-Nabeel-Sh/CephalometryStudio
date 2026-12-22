import { describe, it, expect, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, PAGES, renderPage, applyPageMeta } from "../lib/seo.js";
import { SECTIONS } from "../data/featuresContent.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const page = p => new DOMParser().parseFromString(renderPage(read("index.html"), p), "text/html");
const meta = (doc, sel) => doc.querySelector(sel)?.getAttribute("content");

describe("page heads", () => {
  it.each(["/", "/features"])("%s names its own address everywhere", p => {
    const doc = page(p);
    const url = SITE_URL + p;
    expect(doc.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(url);
    expect(meta(doc, 'meta[property="og:url"]')).toBe(url);
    expect(meta(doc, 'meta[property="og:image"]')).toBe(`${SITE_URL}/og-image.png`);
    expect(doc.title).toBe(PAGES[p].title);
    expect(meta(doc, 'meta[name="description"]')).toBe(PAGES[p].description);
    for (const sel of ["title", 'link[rel="canonical"]', 'meta[name="description"]']) expect(doc.querySelectorAll(sel)).toHaveLength(1);
  });

  it("gives each page a different title and description that say what it is", () => {
    expect(PAGES["/"].title).not.toBe(PAGES["/features"].title);
    expect(PAGES["/"].description).not.toBe(PAGES["/features"].description);
    for (const p of Object.values(PAGES)) expect(p.title).toMatch(/cephalometric/i);
  });

  it("keeps the Google Search Console tag on the home page", () => {
    expect(meta(page("/"), 'meta[name="google-site-verification"]')).toBeTruthy();
  });

  it("has valid structured data on the home page", () => {
    const data = JSON.parse(page("/").querySelector('script[type="application/ld+json"]').textContent);
    expect(data).toMatchObject({ "@type": "WebApplication", url: `${SITE_URL}/`, offers: { price: "0" } });
  });
});

describe("text before JavaScript runs", () => {
  it("home has one heading, an introduction and a link to the features", () => {
    const rootEl = page("/").getElementById("root");
    expect(rootEl.querySelectorAll("h1")).toHaveLength(1);
    expect(rootEl.querySelector("h1").textContent).toMatch(/cephalometric analysis/i);
    expect(rootEl.querySelector('a[href="/features"]')).toBeTruthy();
  });

  it("features lists every section and item the app shows", () => {
    const rootEl = page("/features").getElementById("root");
    expect(rootEl.querySelectorAll("h1")).toHaveLength(1);
    for (const s of SECTIONS) {
      expect(rootEl.textContent).toContain(s.title);
      for (const [, title, text] of s.items) {
        expect(rootEl.textContent).toContain(title);
        expect(rootEl.textContent).toContain(text);
      }
    }
    expect(rootEl.querySelector('a[href="/"]')).toBeTruthy();
  });
});

describe("moving between pages inside the app", () => {
  beforeEach(() => { document.head.innerHTML = '<title>x</title><meta name="description" content="x"><link rel="canonical" href="x">'; });

  it("updates the title, description and canonical address", () => {
    applyPageMeta("/features");
    expect(document.title).toBe(PAGES["/features"].title);
    expect(meta(document, 'meta[name="description"]')).toBe(PAGES["/features"].description);
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(`${SITE_URL}/features`);
    applyPageMeta("/");
    expect(document.title).toBe(PAGES["/"].title);
  });
});

describe("files for crawlers", () => {
  it("robots.txt and the sitemap use the site's address", () => {
    expect(read("public/robots.txt")).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    const locs = [...read("public/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
    expect(locs).toEqual(expect.arrayContaining([`${SITE_URL}/`, `${SITE_URL}/features`, `${SITE_URL}/privacy.html`]));
    expect(locs.every(l => l.startsWith(`${SITE_URL}/`))).toBe(true);
  });

  it.each(["privacy.html", "contribute.html"])("%s has a description and its own canonical address", f => {
    const doc = new DOMParser().parseFromString(read(`public/${f}`), "text/html");
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(`${SITE_URL}/${f}`);
    expect(meta(doc, 'meta[name="description"]')).toBeTruthy();
  });

  it("unknown addresses reach the 404 page, which isn't indexed", () => {
    const { rewrites } = JSON.parse(read("vercel.json"));
    expect(rewrites).toEqual([{ source: "/features", destination: "/features.html" }]);
    expect(read("public/404.html")).toMatch(/name="robots" content="noindex"/);
  });
});
