import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { configDefaults } from "vitest/config";
import { renderPage } from "./src/lib/seo.js";

// Same as vercel.json: lets the AI use several threads where the browser supports it.
const ISOLATION = { "Document-Isolation-Policy": "isolate-and-credentialless" };

// Fills index.html with the page's own head and text, and writes features.html
// (served at /features) from it. See docs/SEO.md.
const seoPages = {
  name: "seo-pages",
  enforce: "post",
  transformIndexHtml: (html, ctx) => renderPage(html, ctx.originalUrl?.split(/[?#]/)[0] === "/features" ? "/features" : "/"),
  generateBundle: {
    order: "post",
    handler(_, bundle) {
      const index = bundle["index.html"];
      if (!index) return; // worker bundles
      this.emitFile({ type: "asset", fileName: "features.html", source: renderPage(String(index.source), "/features") });
    },
  },
};

export default defineConfig({
  server: { headers: ISOLATION },
  preview: { headers: ISOLATION },
  plugins: [
    react(),
    seoPages,
    // Service worker (production builds only): the app shell is precached so the
    // app opens offline; the ONNX runtime and the PDF fonts are cached the first
    // time they are used. The landmark model has its own cache (storage/modelCache.js).
    VitePWA({
      registerType: "prompt",       // src/pwa.js asks before reloading into a new version
      injectRegister: false,
      manifest: false,              // public/site.webmanifest is kept as is
      workbox: {
        // wasm: the DICOM decoders (~400 KB) so DICOM files open offline too;
        // the AI runtime under /ort/ is excluded below and cached on use.
        globPatterns: ["**/*.{js,css,html,svg,woff2,png,webmanifest,wasm}"],
        globIgnores: ["models/**", "ort/**", "fonts/**", "splash-*.png", "og-image.png", "contribute.html", "privacy.html", "404.html", "features.html"],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: "index.html",
        navigateFallbackDenylist: [/^\/contribute\.html/, /^\/privacy\.html/, /^\/models\//, /^\/ort\//, /^\/fonts\//],
        cleanupOutdatedCaches: true,
        // Matchers are copied into sw.js as source text, so they must be
        // self-contained: no closures over variables from this file.
        runtimeCaching: [
          // Runtime JS + wasm (~11 MB): fresh when online, cached copy offline. ignoreVary:
          // the worker and the page request these with different headers.
          { urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/ort/"), handler: "NetworkFirst", options: { cacheName: "ort-runtime", expiration: { maxEntries: 8 }, matchOptions: { ignoreVary: true } } },
          // Amiri / Noto Sans for the PDF report.
          { urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/fonts/"), handler: "CacheFirst", options: { cacheName: "report-fonts", expiration: { maxEntries: 8 } } },
        ],
      },
    }),
  ],
  worker: { format: "es" },
  optimizeDeps: {
    exclude: ["onnxruntime-web"],
    // Packages the app only imports lazily (on a click). Without pre-bundling them at
    // startup, the dev server discovers them on first use, re-bundles, and the open page's
    // import fails ("Failed to fetch dynamically imported module …/.vite/deps/jspdf.js").
    include: ["jspdf", "jspdf-autotable", "plotly.js-basic-dist-min", "mathjs", "katex", "jpeg-lossless-decoder-js"],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.js",
    // Results/, "Results 2/", … hold local AI training outputs (incl. a copy of the app).
    exclude: [...configDefaults.exclude, "Results/**", "Results */**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "html"],
      include: ["src/**/*.{js,jsx}"],
      exclude: ["src/test/**", "src/main.jsx", "src/pwa.js"],
      thresholds: {
        statements: 16,
        branches: 10,
        functions: 11,
        lines: 18,
      },
    },
  },
});
