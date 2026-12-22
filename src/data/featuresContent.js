// The Features page's text, also written into features.html for search engines
// (lib/seo.js). Items: [icon, title, text].

export const FEATURES_HEADING = ["From the first landmark", "to the published result"];
export const FEATURES_INTRO = "Cephalometry Studio traces, measures, analyses and reports — and runs research studies across hundreds of cases. All in your browser, with your patients' data never leaving your device unless you choose.";

export const STATS = [
  ["29", "landmarks placed by AI in seconds"],
  ["23", "drawing and measuring tools"],
  ["8", "research study types"],
  ["0", "uploads: everything runs in your browser"],
];

export const FLOW = [
  ["upload", "Import", "PNG, JPEG, DICOM or TIFF — calibrated from the file when it can be"],
  ["sparkle", "Trace", "AI places the landmarks; you review and correct"],
  ["ruler", "Measure", "Analyses, norms and interpretation update as you go"],
  ["chart", "Study", "Reliability, comparisons and growth across many cases"],
  ["note", "Report", "A PDF for the patient file or the methods section"],
];

export const SECTIONS = [
  {
    id: "trace", eyebrow: "Tracing", color: "#7c5cfc", art: "trace",
    title: "Trace faster, without giving up control",
    lede: "An AI model finds the landmarks, and the workspace is built so checking and correcting them is quick.",
    items: [
      ["sparkle", "AI landmark detection", "A neural network locates 29 cephalometric landmarks on a lateral ceph, entirely on your device. Choose the analysis afterwards: the app shows which landmarks it found and which are still needed."],
      ["eye", "Review queue", "AI points are marked until you confirm them. Step through them one by one, and the report says which were reviewed."],
      ["target", "Guided tracing", "Place landmarks in order with a reference map of where each one sits and Skip, Back or Unsure when a point is hard to see. Press, adjust with a loupe beside the pointer, and lift to place; arrow keys or a nudge pad fine-tune it afterwards."],
      ["layers", "Tidy labels", "Labels move out of each other's way with leader lines, or show only for the active structure."],
      ["undo", "Visible undo", "Every change is listed, so you can see what an undo will take back."],
      ["cursor", "Pen, touch and mouse", "Works with a stylus, fingers or a mouse. Pen-only mode and palm rejection stop a resting hand marking the image, the pen's eraser end deletes, and a two-finger tap undoes."],
    ],
  },
  {
    id: "measure", eyebrow: "Measuring", color: "#38bdf8", art: "measure",
    title: "Every analysis you teach, and the ones you invent",
    lede: "Classic analyses are ready to go; everything else can be built from 23 drawing and measuring tools.",
    items: [
      ["book", "Built-in analyses", "Steiner, Ricketts, McNamara, Downs, Tweed and Björk-Jarabak on lateral cephs; Ricketts, Grummons, Hewitt and incisal canting on AP; plus panoramic, submentovertex, hand-wrist and photos."],
      ["ruler", "23 tools", "Points, lines, angles (3- and 4-point), perpendicular and projected distances, polygons, splines, Béziers, circles, tangents, ratios, sums and more — each measured live."],
      ["sigma", "Custom formulas", "Write your own measurements from existing ones, with LaTeX-typeset equations that also appear in the report."],
      ["scale", "Norms and interpretation", "Compare every value with population norms, see it on a normogram, and read a plain-language interpretation. Edit norms or add your own."],
      ["shuffle", "Signed, consistent conventions", "Signs follow the patient's facing direction (ANB, Wits, convexity), so values are comparable across images."],
    ],
  },
  {
    id: "images", eyebrow: "Images", color: "#34d399", art: "images",
    title: "Straight from the X-ray machine",
    lede: "Open the files your cephalostat produces and get millimetres you can trust.",
    items: [
      ["image", "DICOM and TIFF", "Use Import DICOM in the top bar or when starting a case. Uncompressed, RLE, JPEG (8- and 12-bit), JPEG Lossless, JPEG-LS and JPEG 2000 DICOM files, palette colour, and 16-bit TIFFs — no conversion needed. Patient fields in the file are never read."],
      ["frames", "Multi-frame files and series", "Every frame of a multi-frame file, or every file of a series chosen together, opens in one session in series order. Scroll through them with the frame bar, Shift + mouse wheel or Page Up / Page Down — up to thousands of images."],
      ["ruler", "Automatic calibration", "Pixel spacing comes from the DICOM file, corrected for radiographic magnification when the device records it — and the app tells you when it isn't. A TIFF's resolution is offered, never applied without your say."],
      ["target", "Ruler tick detection", "Draw a line along the radiographic ruler and the app measures the tick spacing across the whole line, to a fraction of a pixel."],
      ["sliders", "Full-depth window and level", "12–16-bit images keep their original data, so you can bring out the soft-tissue profile or the bone without losing detail. In a series, the window you set applies to every frame."],
      ["palette", "Image tools", "Brightness, contrast, edge enhancement, histogram and false-colour maps, plus image layers and overlays — applied to every frame of a series."],
      ["folder", "Batch import", "Bring in a whole folder of images with a CSV of patient and group details, one session per image."],
    ],
  },
  {
    id: "research", eyebrow: "Research", color: "#f59e0b", art: "research",
    title: "From a folder of cephs to a methods section",
    lede: "A full statistics workspace for cephalometric research, with results written up as you'd report them.",
    items: [
      ["check", "Reliability", "ICC (six forms), Bland-Altman and Dahlberg error, with blinded re-tracing: sessions are sealed until the measurement round is done."],
      ["chart", "Descriptive and normative", "Means, SDs, percentiles, reference intervals and z-scores against published norms."],
      ["scale", "Comparisons", "t-tests, ANOVA, MANOVA and non-parametric tests, chosen from the data, with post-hoc tests and effect sizes."],
      ["trend", "Growth and change", "Repeated-measures ANOVA, mixed models, and superimposition with displacements and rotation tracking."],
      ["target", "Correlation and diagnosis", "Correlation and regression (including logistic), ROC curves, optimal thresholds and cross-validated accuracy."],
      ["note", "Write-up included", "Plain-language summaries and APA-style methods and results text with references; export to PDF, Word or CSV."],
    ],
  },
  {
    id: "report", eyebrow: "Reports", color: "#f472b6", art: "report",
    title: "Reports worth handing over",
    lede: "One click turns a case into a polished PDF — for the patient file, a referral or a thesis appendix.",
    items: [
      ["note", "Complete PDF report", "Traced and original images, every measurement with norms, the normogram, interpretation, formulas and research results, with bookmarks."],
      ["palette", "Your look", "Light or dark report themes, your clinic name and logo."],
      ["layers", "Before and after", "Compare two sessions side by side in the same report."],
      ["shield", "Safe sharing", "Anonymize a case before export; the report warns when patient identifiers are still present."],
    ],
  },
  {
    id: "teach", eyebrow: "Teaching & community", color: "#fb923c", art: "teach",
    title: "Made for teaching, shared by its users",
    lede: "Worked examples to learn from, anatomical outlines to trace against, and a library of norms and templates that grows with every contribution.",
    items: [
      ["play", "Step-by-step examples", "Open a fully traced example case and learn it your way: browse it freely, build the tracing up in stages, follow a guided walk-through of every landmark group by group, or see how each measurement maps onto the landmarks."],
      ["bone", "Anatomical silhouettes", "Drop outline drawings of the cranial base, maxilla, mandible, orbit, pterygomaxillary fissure, external auditory meatus and cervical vertebrae onto the image as a tracing reference."],
      ["clipboard", "Templates", "Save an analysis — its landmarks, measurements, formulas and norms — as a template, with or without point positions, and share it with colleagues or students."],
      ["book", "Norms reference", "Browse the built-in norm database with sources and populations, build your own norm library, and import or export norms as CSV or JSON."],
      ["users", "Community library", "Install norm presets and example cases contributed by other users, straight from inside the app."],
      ["link", "Contribute back", "Share your own norm presets or teaching examples with the community through a simple contribution page."],
    ],
  },
  {
    id: "data", eyebrow: "Your data", color: "#a78bfa", art: "data",
    title: "Private by design, everywhere you work",
    lede: "No account, no server, no uploads. Your cases stay yours — and can follow you to your other devices if you want.",
    items: [
      ["lock", "Encrypted on your device", "Cases and images are stored in your browser, encrypted. Nothing is sent to us."],
      ["refresh", "Works offline", "Install it like an app; it opens and works without an internet connection."],
      ["users", "Profiles", "Separate sets of cases on one computer — for a clinic, a study, or each colleague."],
      ["cloud", "Sync through your Google Drive", "Link a profile to your Google account and your cases appear on every device you sign in on, optionally encrypted with your own passphrase."],
      ["save", "Backups", "Download every case in one file, or back up to Google Drive; restore any time."],
      ["folder", "Case manager", "Search, filter and sort every case; open, rename, duplicate, export or delete — one at a time or many."],
    ],
  },
];
