# Project Plan — Discover Switzerland Website

## 1. Project Goal
Build a responsive, accessible, four-page static website about **Switzerland** using semantic HTML5, mobile-first CSS3 (without templates or UI frameworks aside from `normalize.css`), and Creative Commons licensed media.

## 2. Site Architecture & Pages
1. **`index.html` — Home (Discover Switzerland)**
   - Hero section with Matterhorn photography, introduction, and primary CTAs.
   - Quick national facts bar (Federal city, 26 cantons, 4 national languages, population).
   - Three-column highlight cards (Alpine Valleys, Glacial Lakes & Castles, Living Heritage).
   - Historical traveler `<blockquote>` (Ulysses S. Grant via Wikiquote) and language distribution snapshot.
2. **`regions.html` — Regions & Cantons**
   - Full-width Bern skyline banner.
   - Three geographic zones overview (Swiss Alps, Swiss Plateau / Mittelland, Jura Mountains).
   - Destination photo gallery (`Zürich`, `Lucerne`, `Lauterbrunnen`, `Zermatt`).
   - Accessible comparison `<table>` of five Swiss cities/cantons (Canton, Official Language(s), Elevation, Signature Highlight).
3. **`culture.html` — Culture, Cuisine & Travel**
   - Scenic rail section featuring an HTML5 `<video>` clip of the Glacier Express (`assets/media/glacier-express.webm` + poster image).
   - Cultural & culinary highlights (Swiss cheese fondue, Lake Geneva & Chillon Castle).
   - Semantically structured, accessible travel inquiry `<form>` (`<fieldset>`, `<legend>`, `<label>`, `aria-describedby`, live validation).
4. **`credits.html` — Credits & References**
   - Attribution table for every Creative Commons photograph and video, linking to creators and licenses and specifying exact page usage.
   - Cards crediting informational sources (Wikipedia, Wikiquote), typography (Google Fonts: `Fraunces` & `Plus Jakarta Sans`), `normalize.css`, custom favicons, and AI assistance (Google Antigravity / Gemini).

## 3. Wireframe Layout Sketch (Mobile-First)
```text
+------------------------------------------+
| [Cross] Switzerland          [Menu Btn]  |  <- Sticky Header (Flexbox)
+------------------------------------------+
| Eyebrow / H1 Headline                    |
| Lead paragraph + [Primary] [Secondary]   |  <- 1 col mobile -> 2 col desktop (Grid)
| [ Hero Image + Caption ]                 |
+------------------------------------------+
| Bern | 26 Cantons | 4 Languages | ~9M    |  <- Facts Strip (Flexbox)
+------------------------------------------+
| [Card 1]     [Card 2]     [Card 3]       |  <- 1 col -> 2 col -> 3 col (Grid)
+------------------------------------------+
| Quote / Split / Table / Form / Video     |  <- Page-specific content
+------------------------------------------+
| Brand        | Pages      | Licensing    |  <- Footer (1 col -> 3 col Grid)
+------------------------------------------+
```

## 4. Design System & CSS Strategy
- **Reset**: `css/normalize.css` (v8.0.1, MIT License).
- **Custom Stylesheet**: `css/styles.css` applied to all 4 pages.
- **Typography**: `Fraunces` (display headings) + `Plus Jakarta Sans` (body text).
- **Color Palette**: Warm ivory background (`#faf8f5`), deep alpine slate text (`#14222c`), Swiss crimson accent (`#c81e17`), alpine forest focus ring (`#1b4d42`).
- **Responsive Breakpoints (Mobile-First)**:
  - Base: `320px+` (single-column layout, collapsible mobile nav).
  - Tablet (`min-width: 48rem` / `768px`): inline horizontal nav, 2-column grids, 3-column footer.
  - Desktop (`min-width: 64rem` / `1024px`): 2-column hero split, 3-column feature cards.
  - Wide (`min-width: 90rem` / `1440px` to `1920px+`): expanded max container width (`82rem`).

## 5. Accessibility & Performance Checklist
- Visible-on-focus skip-to-content link (`#main-content`) on every page.
- Full keyboard navigation with clear `:focus-visible` indicators and `Escape` support for the mobile menu.
- Keyboard-focusable horizontal scroll wrapper (`.table-wrap`) around data tables for `320px` viewports.
- Unique SEO `<meta name="description">` and cross-device favicons (`ICO`, `SVG`, `16x16`, `32x32`, `180x180`, `192x192`, `512x512`, `site.webmanifest`) on all pages.
- Optimized JPEG dimensions/quality and compressed 480p VP9 WebM video with `preload="metadata"`.

## 6. Verification & Deployment
1. Validate HTML semantics, required tags, metadata, and asset paths across all 4 pages.
2. Test live rendering, responsiveness (`320px`, `768px`, `1920px`), mobile menu toggle, video metadata, and form validation in a headless browser.
3. Commit all source and media files to Git (`main`) and push to a public GitHub repository.
