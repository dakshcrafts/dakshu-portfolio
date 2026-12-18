# DAKSHU 3.0 — GitHub & Website Content Audit

**Audit Date:** 2026-12-17  
**Target Website Directory:** `E:\Portfolio\Dakshu Portfolio`  
**Baseline Preview Inspected:** `http://127.0.0.1:4173/`  
**GitHub Profile:** https://github.com/dakshcrafts  
**Profile README Repo:** https://github.com/dakshcrafts/dakshcrafts

---

## 1. Genuine Profile Imagery Audit

| Asset | Source | Dimensions / Type | Role in DAKSHU 3.0 | Confidence |
|---|---|---|---|---|
| `assets/images/animated-id-card.gif` | `https://github.com/dakshcrafts/dakshcrafts/blob/main/assets/animated-id-card.gif` (referenced in `README.md` line 6) | Animated Developer ID Card containing Daksh Sharma's genuine portrait (blue shirt & tie) | Hero 3D Developer ID Card / Interactive Identity Specimen | Verified |
| `assets/images/developer-id-card.png` | `https://github.com/dakshcrafts/dakshcrafts/blob/main/assets/developer-id-card.png` (static fallback in `README.md` line 8) | Static PNG Developer ID Card with genuine portrait | Static/Reduced-Motion Fallback for the Hero ID Card | Verified |
| `assets/images/profile.jpg` | Existing local asset in `E:\Portfolio\Dakshu Portfolio\assets\images\profile.jpg` | High-resolution square portrait of Daksh Sharma | Primary clean portrait for Hero/About 3D frame & Image Processing Toolkit live canvas | Verified |

---

## 2. Verified Repositories Inventory (12 Public Repos on `@dakshcrafts`)

| Repository | Language | Stars | Verified Purpose & Source Findings | Portfolio Placement | Confidence |
|---|---|---|---|---|---|
| [`FinRecon-AI`](https://github.com/dakshcrafts/FinRecon-AI) | Python | 4 | **FinRecon AI (GRIPHER)** — Intelligent Invoice & Payment Reconciliation platform built for **ARCHITHON 2026** by **Team Griphers** (Daksh Sharma, Team Leader). FastAPI + Uvicorn backend, PySide6 (`QWebEngineView`) desktop shell (`desktop_run.py`), SQLAlchemy 2.0 + ACID SQLite ledger, RapidFuzz fuzzy entity matching, integer minor-unit currency normalization, multi-format CSV/XLSX/PDF ingestion (`OpenPyXL`, `pypdf`, `PyMuPDF`, `pytesseract`), `ReportLab` vector PDF & styled Excel export, `Chart.js` analytics, `pytest` test suite, `PyInstaller` packaging. 4 real UI screenshots (`Dashboard Overview.png`, `Reconciliation Result.png`, `Mismatch Review.png`, `Reports & Export.png`) downloaded locally. | #1 Flagship Case Study + Interactive Simulation | High (README + `requirements.txt` + router/tree verified) |
| [`medicine-reminder-python`](https://github.com/dakshcrafts/medicine-reminder-python) | Python | 1 | Desktop Tkinter + MySQL (`mysql-connector-python`) medication scheduler (`medicin_reminder.py`). Includes user signup/login in MySQL (`login_db`), dynamic `ttk.Treeview` table, double-click deletion, `datetime` 60-second alert polling, 4 real screenshots (`main page.png`, `login page.png`, `add medicine.png`, `reminder alert.png`) & YouTube Shorts demo (`https://youtube.com/shorts/i1nrDrzErXE`). | #2 Featured Case Study + Interactive Simulation | High (README + Python source verified) |
| [`image-processing-toolkit`](https://github.com/dakshcrafts/image-processing-toolkit) | Python | 1 | Dark-themed Tkinter desktop image editor (`Image Processing Toolkit.py`) using `Pillow (PIL)` (`Image`, `ImageFilter`, `ImageEnhance`, `ImageTk`) and `NumPy` (`np.array`, `np.clip`) for brightness, contrast, weighted grayscale, inversion, box blur, sharpen, crop, resize, rotate, flip, and PNG/JPEG export. 2 real screenshots (`home page.png`, `main page.png`). | #3 Featured Case Study + Live Filter Canvas | High (README + Python source verified) |
| [`cave-rover-SIH2026`](https://github.com/dakshcrafts/cave-rover-SIH2026) | C++ | 1 | **Cave Rover** — Mine Safety & Rescue Robot for **Smart India Hackathon 2026 (`SIH26039`)** by Team Innovation'sLife. Arduino Uno (`ATmega328P`), ESP32-CAM video stream, L298N differential drive, HC-05 Bluetooth telemetry, MQ-135 gas sensor, HC-SR04 ultrasonic ranging, thermal sensing. | #4 Featured Case Study (Hardware / Embedded) | High (README + repo structure verified) |
| [`encryption-decryption-python`](https://github.com/dakshcrafts/encryption-decryption-python) | Python | 0 | `ENDE_Generator.py` — Custom character substitution, message splitting, time-based ASCII shift logic (`datetime`, `random`), and MySQL (`ENDE_SYS`) OTP verification required for decryption. | #5 Featured Project / Case Study | High (README + Python source verified) |
| [`student-result-analyzer`](https://github.com/dakshcrafts/student-result-analyzer) | Python | 1 | `Student-Result-Analyzer.py` — CLI academic record manager using Python `json`, `mysql.connector`, and `numpy` to store/update/query student marks in MySQL (`student_analyzer`). | #6 Featured Project / GitHub Archive | High (Python source verified) |
| [`Payment-Foam`](https://github.com/dakshcrafts/Payment-Foam) | HTML | 0 | Frontend checkout payment details form (`Payment_Foam.html`, `payment.css`). | Featured UI / GitHub Archive + Interactive Card Preview | High (Repo files verified) |
| [`Programming-Journey`](https://github.com/dakshcrafts/Programming-Journey) | Python | 0 | Structured repository of Python basics/advanced exercises, math module scripts, and HTML/CSS practice (`Eagle-head-yt`, `web-practice`). | GitHub Archive | High |
| [`dakshcrafts`](https://github.com/dakshcrafts/dakshcrafts) | HTML | 1 | GitHub profile README, automated GitHub Actions stats pipeline (`generate_stats.py`), and `certificates.html` 3D certificate gallery. | Source of Truth for Stats, Skills & Certificates | High |
| [`dakshu-portfolio`](https://github.com/dakshcrafts/dakshu-portfolio) | CSS | 0 | Existing portfolio repository (`homepage: https://dakshu-portfolio.vercel.app`). | Canonical Portfolio Deployment URL Reference | High |
| [`github-readme-stats`](https://github.com/dakshcrafts/github-readme-stats) | — | 0 | Forked stats card project (`fork: true`). | Excluded from original showcase (fork) | High |
| [`github-readme-activity-graph`](https://github.com/dakshcrafts/github-readme-activity-graph) | — | 0 | Forked activity graph project (`fork: true`). | Excluded from original showcase (fork) | High |

---

## 3. Verified Technical Stack (Evidence-Backed)

1. **Programming Languages:**
   - **Python** — Primary language across `FinRecon-AI`, `medicine-reminder-python`, `image-processing-toolkit`, `encryption-decryption-python`, `student-result-analyzer`, `Programming-Journey` (`56.1%` owned-repo byte share).
   - **C / C++** — Verified in `dakshcrafts` profile (`c.svg`), `cave-rover-SIH2026` Arduino firmware (`C++`).
   - **HTML5 & CSS3** — Verified in `Payment-Foam`, `dakshcrafts/certificates.html`, `Programming-Journey`, `dakshu-portfolio` (`29.8%` HTML + `8.3%` CSS).
   - **JavaScript** — Verified in `dakshu-portfolio` ES modules, `dakshcrafts/certificates.html`, and `FinRecon-AI` (`5.0%` owned-repo byte share).
2. **Frameworks & UI Libraries:**
   - **FastAPI & Uvicorn**, **Pydantic v2**, **Jinja2**, **Chart.js** (`FinRecon-AI`).
   - **PySide6 (Qt / QWebEngineView)** (`FinRecon-AI` desktop shell).
   - **Tkinter / ttk** (`medicine-reminder-python`, `image-processing-toolkit`).
3. **Databases & Persistence:**
   - **SQLite** + **SQLAlchemy 2.0** (`FinRecon-AI`).
   - **MySQL** + **`mysql-connector-python`** (`medicine-reminder-python`, `encryption-decryption-python`, `student-result-analyzer`).
4. **AI, ML & Data Science Tools:**
   - **NumPy** (`image-processing-toolkit`, `student-result-analyzer`, `dakshcrafts` skills).
   - **Pandas** (`FinRecon-AI`, `dakshcrafts` skills).
   - **Pillow (PIL)** (`image-processing-toolkit`).
   - **RapidFuzz** (`FinRecon-AI` fuzzy entity matching).
   - **Matplotlib** (`dakshcrafts` skills SVG & README — labeled `Exploring / Data Science` where not tied to a shipped app).
   - **PyPDF / PyMuPDF / PyTesseract / ReportLab / OpenPyXL** (`FinRecon-AI` ingestion & reporting).
   - **Jupyter Notebook** (`dakshcrafts` `jupyter-notebook.svg`).
5. **Developer Tools, Cloud & Hardware:**
   - **Git & GitHub / GitHub Actions** (`dakshcrafts` automated SVG pipeline, all repos).
   - **VS Code** (`dakshcrafts` skills SVG).
   - **Pytest & PyInstaller** (`FinRecon-AI`).
   - **Google Cloud** (`google-cloud.svg`, Google Cloud Arcade Silver League — `4,966 pts`, `90 public badges`: `20 Arcade + 70 Skill Badges`).
   - **Arduino Uno / ESP32-CAM** (`cave-rover-SIH2026`, `arduino.svg`).

---

## 4. Verified Certificates, Hackathons & Achievements

1. **Smart India Hackathon 2026 — Internal Round** (`sih-2026-internal-round.jpg`) — R.D. Engineering College · MoE Innovation Cell · `11–12 Sep 2026` · Team Innovation'sLife (`cave-rover-SIH2026`).
2. **ARCHITHON — Certificate of Participation** (`archithon-syntaxis-2026.jpg`) — R.D. Engineering College · Syntaxis 2026 · Team Griphers Leader (`FinRecon-AI`).
3. **Coding Contest — Certificate of Achievement** (`syntaxis-2026-coding-contest.jpg`) — R.D. Engineering College · Syntaxis 2026 · `29 Oct 2026`.
4. **Career Guidance on Trends with AI** (`syntaxis-2026-ai-trends-workshop.jpg`) — R.D. Engineering College · Syntaxis 2026 Workshop · `2026`.
5. **RHESIS: Crack Top Product-Based Companies** (`syntaxis-2026-rhesis-discourse.jpg`) — R.D. Engineering College · Syntaxis 2026 Tech Discourse · `2026`.
6. **Pantheon Games — Team NOX eSports** (`syntaxis-2026-pantheon-games.jpg`) — R.D. Engineering College · Syntaxis 2026 · `2026`.
7. **Google Cloud Arcade (Silver League)** — `4,966 points`, `90 public badges` (`20 Arcade` + `70 Skill`), profile: `https://www.skills.google/public_profiles/78411933-8e28-4125-ac54-2b99efdd2c50`.
8. **AWS Builder Community** — `@dakshsharma18` (`https://builder.aws.com/community/@dakshsharma18?tab=badges`).

---

## 5. Verified GitHub Statistics (`2026-12-17 UTC` via `dakshcrafts` pipeline)

- **Public Repositories:** `12` (`10` owned + `2` forks)
- **Total Stars:** `9` | **Total Forks:** `1` | **Followers:** `7`
- **1-Year Contributions:** `113` | **1-Year Commits:** `96`
- **Last 30 Days:** `9 contributions` (Peak day: `3`)
- **Streaks:** Current `1d` | Longest `5d`
- **Language Mix (owned bytes):** `Python 56.1%`, `HTML 29.8%`, `CSS 8.3%`, `JavaScript 5.0%`, `PowerShell 0.5%`, `Other 0.2%`

---

## 6. Verified Social & Profile Channels

- **GitHub:** `https://github.com/dakshcrafts`
- **LinkedIn:** `https://linkedin.com/in/daksh-sharma-86184a405`
- **Email:** `dakshsharma5280@gmail.com`
- **Portfolio URL:** `https://dakshu-portfolio.vercel.app`
- **LeetCode:** `https://leetcode.com/u/fCC352iNqb/`
- **GeeksforGeeks:** `https://www.geeksforgeeks.org/user/dakshupy/`
- **X (Twitter):** `https://x.com/DakshSharma52`
- **Instagram:** `https://www.instagram.com/dakshu.py`
- **YouTube:** `https://youtube.com/@dakshcrafts`

---

## 7. Baseline Website Gaps Identified at `http://127.0.0.1:4173/`

1. Hero lacks Daksh's genuine portrait / animated GitHub ID card in a spatial 3D composition.
2. Page motion relies solely on basic IntersectionObserver fade-ups and static cards — lacks Lenis smooth scrolling, GSAP ScrollTrigger pinned/horizontal storytelling, WebGL/3D depth, SVG path drawing, and horizontal skill/certificate rails.
3. Missing verified repositories (`cave-rover-SIH2026`, `encryption-decryption-python`, `student-result-analyzer`) and Google Cloud Arcade / AWS Builder / LeetCode / GeeksforGeeks credentials.
4. Tech stack lacks official skill SVG icons (`assets/skills/*.svg`), project-to-technology relationship mapping, and interactive constellation/rail presentation.
5. GitHub section lacks live language breakdown chart and verified contribution activity visualization.
6. Resume PDF (`assets/resume/Daksh_Sharma_Resume.pdf`) is not present locally — download button must remain omitted until supplied.
