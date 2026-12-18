# DAKSHU 3.0 — Final Implementation & QA Report

**Project Directory:** `E:\Portfolio\Dakshu Portfolio`  
**Local Preview URL:** `http://127.0.0.1:4173/`  
**GitHub Profile:** https://github.com/dakshcrafts  
**Branch:** `portfolio/dakshu-2-redesign` (backed up to scratch + committed before edits)

---

## 1. Final Implemented Features

1. **Immersive 3D Hero (`js/scene3d.js`, `js/app.js`):**
   - WebGL Three.js spatial node-and-edge lattice + octahedral wireframe core (`#hero-3d-canvas`) with pointer parallax, IntersectionObserver offscreen pausing, DPR capping, and `prefers-reduced-motion` static fallback.
   - Genuine face portrait (`assets/images/daksh-portrait.jpg`, `768×1024`) with an interactive toggle to switch between the clean Portrait and the genuine GitHub README `animated-id-card.gif` (automatically using static `developer-id-card.png` under reduced motion).
   - Live Python profile trace panel with animated line focus and 4-step workflow nodes (`Explore -> Decompose -> Build -> Refine`).
2. **About & Mindset (`#about`):**
   - Grounded first-person narrative reflecting curiosity, analytical decomposition, persistence, and clear communication without generic filler or fabricated claims.
   - Genuine iCard portrait with scroll-linked subtle parallax.
3. **Interactive Tech Stack & Skill Constellation (`#stack`):**
   - Rebuilt strictly from verified `dakshcrafts` and repository evidence across 7 categories (`Programming Languages`, `Frontend Technologies`, `Desktop Application Development`, `Databases`, `Data Science & Scientific Computing`, `AI/ML Learning`, `Developer Tools`) using official SVG icons from `dakshcrafts/assets/skills/`.
   - Removed `FastAPI`, `PySide6`, and `JavaScript` from all public-facing skills/technology lists (while preserving internal portfolio ES modules).
   - Interactive category filters + click-to-inspect evidence panel linking directly to verified repositories and case studies.
4. **Projects Showcase & Source-Accurate `Payment-Foam` Preview (`#work`):**
   - **Flagship Case Study:** `FinRecon AI` (`ARCHITHON 2026`, Team Griphers) with 4 real UI screenshots (`dashboard-overview.png`, `reconciliation-result.png`, `mismatch-review.png`, `reports-export.png`) and interactive architecture-workflow case study modal.
   - **Desktop Pinned Horizontal Showcase (`GSAP ScrollTrigger`):** `Payment Form (Payment-Foam)`, `Medicine Reminder`, `Image Processing Toolkit`, `Cave Rover (SIH26039)`, `Encryption & Decryption System`, and `Student Result Analyzer` — stacks naturally on tablet/mobile (`<= 1024px`) so touch scrolling is never trapped.
   - **No Fabricated Mockups:** Removed simulated interactive mockups for `Medicine Reminder`, `Image Processing Toolkit`, `Encryption & Decryption System`, `Student Result Analyzer`, `FinRecon AI`, and `Cave Rover`. Replaced with real repository screenshots, `Cave Rover` hardware/circuit photos, `project-crypto-preview.svg`, and an honest static CLI presentation for `Student Result Analyzer`.
   - **Source-Accurate `Payment-Foam` Replica (`js/mockups.js`):** Sandboxed `iframe` (`srcdoc`) reproducing `Payment_Foam.html` + `payment.css` verbatim (same `#f2f2f2` container, Verdana typography, Contact & Payment fields, labels including `Crad Type:`, `--Slect A Card Type--`, `Rupe`, native HTML5 `required` validation, `#0004ffc2` -> `#4caf84` submit button) with an **Expand** modal. Missing `work/*.jpg` card icons from the repo are omitted cleanly to avoid 404 errors.
5. **Verified GitHub Activity (`#github`):**
   - Displays verified `dakshcrafts` metrics (`12` public repos, `9` stars, `113` 1Y contributions, `96` 1Y commits, `5d` longest streak, language distribution bar, and synced stats SVGs) paired with live public GitHub REST API repository cards (`sessionStorage` cached + graceful local fallback).
6. **Credentials & 3D Certificate Gallery (`#certificates`):**
   - Google Cloud Arcade Silver League (`4,966 pts`, `90 public badges`), AWS Builder Community (`@dakshsharma18`), LeetCode (`@fCC352iNqb`), and GeeksforGeeks (`@dakshupy`).
   - Category-filtered horizontal 3D certificate carousel with prev/next controls and accessible full-resolution lightbox modal + download button for all 6 genuine certificates.
7. **Git-Branch Developer Journey (`#journey`):**
   - Animated SVG branch path drawn on scroll (`ScrollTrigger`) separating completed milestones (`B.Tech CSE`, desktop GUIs, `SIH 2026`, `ARCHITHON 2026`) from active learning (`DSA`, `Cloud`, `ML`) and future goals.
8. **Dedicated Resume PDF Viewer Section (`#resume`):**
   - Editorial `RESUME.` section with 3D layered dark document presentation, subtle reveal animation, and an actual embedded PDF preview (`<object data="assets/Daksh_Sharma_Resume.pdf#view=FitH" type="application/pdf">`) plus mobile-friendly fallback.
   - Includes separate **Download Resume (PDF)** (`download="Daksh_Sharma_Resume.pdf"`) and **View Resume** (`target="_blank"`) buttons preserving native browser zoom and print controls.
9. **Smooth Scrolling, Accessibility & Utilities:**
   - `Lenis` smooth scrolling synced with `GSAP ScrollTrigger`, top scroll-progress bar, active-section nav spy, skip link, keyboard modal escape/focus return, mobile drawer (`aria-hidden` + `aria-expanded`), `mailto:` contact form, clipboard copy + toast, Delhi live IST clock, back-to-top button, and optional Web Audio toggle.

---

## 2. Verified Technology Stack (Public Portfolio Display vs. Internal Site Engine)

- **Publicly Displayed Skills:** `Python`, `C`, `HTML5`, `CSS3`, `Tkinter`, `Pillow (PIL)`, `MySQL`, `SQLite`, `NumPy`, `Pandas`, `Matplotlib`, `Jupyter Notebook`, `Artificial Intelligence & Machine Learning` *(Currently learning)*, `Data Structures & Algorithms` *(Currently learning)*, `Git`, `GitHub`, `VS Code`, `Google Cloud`, `Arduino`.
- **Internal Website Libraries (zero npm/bundler build step):**
  - `Three.js` (`0.170.0` ESM CDN) — hero 3D spatial lattice scene (`js/scene3d.js`).
  - `GSAP` + `ScrollTrigger` (`3.12.5` CDN) — hero reveal, parallax, SVG path drawing, horizontal project pinning (`js/animations.js`).
  - `Lenis` (`1.1.18` CDN) — smooth desktop scrolling (`js/animations.js`).

---

## 3. Files Created & Modified

- **Created:**
  - `assets/images/icard-portrait.png` (cropped directly from `developer-id-card.png`)
  - `assets/images/developer-id-card.png`, `assets/images/animated-id-card.gif`
  - `assets/images/projects/finrecon-ai/*.png` (4 screenshots)
  - `assets/images/projects/medicine-reminder/*.png` (4 screenshots)
  - `assets/images/projects/image-toolkit/*.png` (2 screenshots)
  - `assets/images/projects/cave-rover/*.jpeg` (2 hardware/circuit images)
  - `assets/images/projects/encryption-decryption/project-crypto-preview.svg`
  - `assets/skills/*.svg` (16 official skill icons), `assets/stats/*.svg` (5 stats SVGs), `assets/certificates/*.jpg` (6 certificates)
  - `js/scene3d.js`, `robots.txt`, `sitemap.xml`
  - `docs/GITHUB_CONTENT_AUDIT.md`, `docs/CONTENT_VERIFICATION.md`, `docs/DAKSHU_3_FINAL_REPORT.md`
- **Modified:**
  - `index.html`, `assets/images/favicon.svg`
  - `css/variables.css`, `css/reset.css`, `css/typography.css`, `css/components.css`, `css/sections.css`, `css/responsive.css`
  - `js/data.js`, `js/mockups.js`, `js/animations.js`, `js/cursor.js`, `js/app.js`
- **Removed (unused stub/placeholder docs from original folder):** `assets/images/readme-img.md`, `css/readme-css.md`, `js/readme-js.md`.
- **Untouched:** `E:\Portfolio\src\data\portfolio.ts` (outside target project) and `assets/images/profile.jpg` (preserved intact in assets/backup).

---

## 4. Verification & Browser QA Summary

- `node --check` passed on all 6 ES modules (`data.js`, `scene3d.js`, `cursor.js`, `animations.js`, `mockups.js`, `app.js`).
- Local asset check confirmed all genuine referenced image/SVG/certificate paths exist on disk.
- Live headless Microsoft Edge Playwright QA on `http://127.0.0.1:4173/`:
  - `0` console errors, `0` uncaught page errors, `0` failed network requests.
  - `0px` horizontal overflow (`scrollWidth === innerWidth`) at `1280×800`, `768×1024`, `375×667`, and `320×640`.
  - Verified Hero `icard-portrait.png` + `animated-id-card.gif` toggle + static `developer-id-card.png` reduced-motion fallback.
  - Verified `Payment-Foam` inline iframe & Expand modal HTML5 validation (`Pay Now` submission).
  - Verified Skills filtering & inspector (`FastAPI`, `PySide6`, `JavaScript` absent from skills & resume UI).
  - Verified FinRecon AI Case Study modal, Certificate filter & Lightbox modal, Resume pending state, and Mobile drawer open/close.

---

## 5. Remaining Genuine Asset Needed & Local Run Command

- **Missing Asset:** None (`assets/Daksh_Sharma_Resume.pdf` and `assets/images/daksh-portrait.jpg` are both integrated and verified).
- **Run Locally:**
  ```powershell
  python -m http.server 4173 --bind 127.0.0.1 --directory "E:\Portfolio\Dakshu Portfolio"
  ```
  Then open `http://127.0.0.1:4173/`.
