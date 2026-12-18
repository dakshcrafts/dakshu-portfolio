/**
 * Master Application Orchestrator — DAKSHU 3.0
 *
 * Single-source-of-truth rendering from js/data.js:
 * - Genuine GitHub README iCard portrait (icard-portrait.png & animated-id-card.gif)
 * - Genuine project screenshots & cave-rover/crypto repo visuals
 * - Source-accurate Payment-Foam HTML5/CSS3 interactive replica
 * - Corrected public skills (no FastAPI, PySide6, or JavaScript in public skills UI)
 * - Dedicated animated Resume section (hiding PDF download until genuine PDF exists)
 */

import { PORTFOLIO_DATA } from './data.js';
import { initCursor } from './cursor.js';
import { initAnimations, observeReveals, getLenis } from './animations.js';
import { PAYMENT_FOAM_SRCDOC, initProjectMockups } from './mockups.js';
import { initScene3D } from './scene3d.js';

const GITHUB_CACHE_KEY = 'dakshu_github_repos_v3';
const GITHUB_CACHE_TTL_MS = 15 * 60 * 1000;

class SoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playClick(freq = 560) {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.035, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Ignore Web Audio blocks
    }
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatHeadlineLine(line) {
  const safe = escapeHtml(line.text);
  if (!line.accent || !line.accentWord) return safe;
  const target = escapeHtml(line.accentWord);
  return safe.replace(target, `<span class="text-ember">${target}</span>`);
}

function showToast(msg) {
  const toast = document.querySelector('.toast-notification');
  const toastText = document.querySelector('.toast-text');
  if (!toast || !toastText) return;
  toastText.textContent = msg;
  toast.classList.add('is-active');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-active');
  }, 2600);
}

/* ==================== 1. HERO (GENUINE README ICARD PORTRAIT + CODE TRACE) ==================== */

function renderHero() {
  const root = document.getElementById('hero-root');
  const footerRoot = document.getElementById('hero-footer-root');
  if (!root || !footerRoot) return;

  const { identity, assets, heroCodeTrace, meta, contact } = PORTFOLIO_DATA;
  const linkedin = contact.socials.find((s) => s.name === 'LinkedIn');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const idCardDefault = prefersReduced ? assets.readmeIdCardStatic : assets.readmeIdCardAnimated;

  const headlineHtml = identity.headlineLines
    .map((line) => `<span class="hero-headline-line">${formatHeadlineLine(line)}</span>`)
    .join('');

  const codeHtml = heroCodeTrace.lines
    .map(
      (l) => `
      <div class="code-line hero-code-line">
        <span class="code-line-num">${escapeHtml(l.num)}</span>
        <span class="code-line-text is-${escapeHtml(l.type)}">${escapeHtml(l.code)}</span>
      </div>`
    )
    .join('');

  root.innerHTML = `
    <div class="hero-copy-col">
      <div class="section-eyebrow">
        <span class="eyebrow-pip" aria-hidden="true"></span>
        <span>${escapeHtml(identity.eyebrow)}</span>
      </div>

      <h1 class="hero-headline">${headlineHtml}</h1>

      <p class="section-lead">${escapeHtml(identity.heroSummary)}</p>

      <div class="hero-roles" aria-label="Developer Identity">
        <span class="mono-tag is-ember">${escapeHtml(identity.statusLine)}<span class="terminal-caret" aria-hidden="true"></span></span>
        ${identity.roles.map((r) => `<span class="mono-tag">${escapeHtml(r)}</span>`).join('')}
      </div>

      <div class="hero-actions">
        <a href="#work" class="btn btn-ember btn-magnetic" data-cursor="PROJECTS">Explore Projects</a>
        <a href="${escapeHtml(meta.githubProfileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-magnetic" data-cursor="GITHUB">GitHub</a>
        ${linkedin ? `<a href="${escapeHtml(linkedin.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-magnetic" data-cursor="LINKEDIN">LinkedIn</a>` : ''}
        <a href="#resume" class="btn btn-outline btn-magnetic" data-cursor="RESUME">Resume</a>
      </div>
    </div>

    <div class="hero-spatial-stage">
      <div class="hero-id-card-frame" data-tilt data-tilt-max="6">
        <div class="hero-portrait-box">
          <img
            id="hero-portrait-visual"
            src="${escapeHtml(assets.portrait.src)}"
            alt="${escapeHtml(assets.portrait.alt)}"
            width="${assets.portrait.width}"
            height="${assets.portrait.height}"
            class="hero-portrait-img"
            style="object-fit:cover;object-position:center top;"
          >
        </div>
        <div class="hero-id-meta">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
            <span class="font-mono text-ember" style="font-size:0.68rem;font-weight:700;">ID // @${escapeHtml(meta.githubUsername)}</span>
            <span class="mono-tag is-ember" style="font-size:0.58rem;padding:0.16rem 0.45rem;">ACTIVE</span>
          </div>
          <div>
            <strong style="font-family:var(--font-display);font-size:1.25rem;display:block;">${escapeHtml(identity.name)}</strong>
            <span class="font-mono" style="font-size:0.72rem;color:var(--text-secondary);">${escapeHtml(identity.positioning)}</span>
          </div>
          <p style="font-size:0.78rem;color:var(--text-secondary);line-height:1.45;">
            ${escapeHtml(identity.education.institution)} · ${escapeHtml(meta.location)}
          </p>
          <div class="hero-id-toggle-row" role="group" aria-label="Switch portrait view">
            <button type="button" class="hero-specimen-btn is-active" data-hero-visual="portrait" aria-pressed="true">Portrait</button>
            <button type="button" class="hero-specimen-btn" data-hero-visual="idcard" aria-pressed="false">GitHub iCard</button>
          </div>
        </div>
      </div>

      <div class="code-window" data-tilt data-tilt-max="3" aria-label="Developer profile execution trace">
        <div class="code-window-bar">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot dot-red"></span>
            <span class="window-dot dot-yellow"></span>
            <span class="window-dot dot-green"></span>
          </div>
          <span class="window-title">${escapeHtml(heroCodeTrace.filename)}</span>
          <span class="mono-tag is-muted" style="font-size:0.62rem;">PYTHON</span>
        </div>
        <div class="code-window-body">${codeHtml}</div>
        <div class="node-pipeline" aria-label="Engineering workflow nodes">
          <span class="pipeline-node hero-pipeline-node">01. Explore</span>
          <span class="pipeline-arrow" aria-hidden="true">→</span>
          <span class="pipeline-node hero-pipeline-node">02. Decompose</span>
          <span class="pipeline-arrow" aria-hidden="true">→</span>
          <span class="pipeline-node hero-pipeline-node">03. Build</span>
          <span class="pipeline-arrow" aria-hidden="true">→</span>
          <span class="pipeline-node hero-pipeline-node">04. Refine</span>
        </div>
      </div>
    </div>
  `;

  footerRoot.innerHTML = `
    <span>${escapeHtml(identity.name.toUpperCase())} · ${escapeHtml(identity.brandName)} · ${escapeHtml(meta.location.toUpperCase())}</span>
    <span>12 PUBLIC REPOS · ARCHITHON &amp; SIH 2026 PARTICIPANT · GOOGLE CLOUD ARCADE SILVER</span>
  `;

  const visualImg = document.getElementById('hero-portrait-visual');
  root.querySelectorAll('[data-hero-visual]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-hero-visual');
      root.querySelectorAll('[data-hero-visual]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (!visualImg) return;
      if (mode === 'idcard') {
        visualImg.src = idCardDefault.src;
        visualImg.alt = idCardDefault.alt;
        visualImg.style.objectFit = 'contain';
        visualImg.style.objectPosition = 'center center';
      } else {
        visualImg.src = assets.portrait.src;
        visualImg.alt = assets.portrait.alt;
        visualImg.style.objectFit = 'cover';
        visualImg.style.objectPosition = 'center top';
      }
    });
  });
}

/* ==================== 2. ABOUT ==================== */

function renderAbout() {
  const root = document.getElementById('about-root');
  if (!root) return;

  const { identity, assets, meta } = PORTFOLIO_DATA;
  root.innerHTML = `
    <div class="surface-card about-portrait-card" data-reveal data-tilt data-tilt-max="4">
      <div class="about-image-frame">
        <img
          src="${escapeHtml(assets.portrait.src)}"
          alt="${escapeHtml(assets.portrait.alt)}"
          width="${assets.portrait.width}"
          height="${assets.portrait.height}"
          class="about-profile-image"
          loading="lazy"
        >
        <div class="photo-badge-overlay">
          <span>${escapeHtml(identity.name.toUpperCase())}</span>
          <span class="text-ember" style="font-weight:700;">${escapeHtml(identity.brandName)}</span>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.45rem;">
        <div class="section-eyebrow">
          <span class="eyebrow-pip" aria-hidden="true"></span>
          <span>${escapeHtml(meta.coordinates)} · ${escapeHtml(meta.location.toUpperCase())}</span>
        </div>
        <div class="mono-tag is-ember" style="justify-content:center;">
          <span>${escapeHtml(identity.education.degree)} · ${escapeHtml(identity.education.institution)}</span>
        </div>
      </div>
    </div>

    <div class="about-story-col" data-reveal>
      <div class="section-eyebrow">
        <span class="eyebrow-index">[ 01 / ABOUT ]</span>
        <span>ENGINEERING APPROACH &amp; STORY</span>
      </div>

      <h2 class="section-title">Curious by nature. Persistent through iteration.</h2>

      <p class="section-lead" style="color:var(--text-primary);">${escapeHtml(identity.narrative.lead)}</p>
      ${identity.narrative.paragraphs.map((p) => `<p class="prose-body">${escapeHtml(p)}</p>`).join('')}

      <blockquote class="about-quote">“${escapeHtml(identity.tagline)}”</blockquote>

      <div class="principles-grid">
        ${identity.principles
          .map(
            (item) => `
          <article class="principle-card" data-tilt data-tilt-max="4">
            <span class="principle-num">${escapeHtml(item.index)}</span>
            <h3 class="principle-title">${escapeHtml(item.title)}</h3>
            <p class="principle-desc">${escapeHtml(item.detail)}</p>
          </article>`
          )
          .join('')}
      </div>
    </div>
  `;
}

/* ==================== 3. TECH STACK & INTERACTIVE SKILL CONSTELLATION ==================== */

function renderSkills() {
  const root = document.getElementById('skills-root');
  if (!root) return;

  const { skills, projects } = PORTFOLIO_DATA;
  const categories = ['ALL', ...new Set(skills.map((s) => s.category))];
  const iconSkills = skills.filter((s) => s.icon);
  const railItems = [...iconSkills, ...iconSkills];

  let activeCategory = 'ALL';
  let selectedSkillName = skills[0].name;

  root.innerHTML = `
    <div class="skills-marquee-shell" aria-label="Verified technology strip">
      <div class="skills-scrub-track">
        ${railItems
          .map(
            (s) => `
          <span class="skill-rail-chip">
            <img src="${escapeHtml(s.icon)}" alt="" width="22" height="22">
            <span>${escapeHtml(s.name)}</span>
          </span>`
          )
          .join('')}
      </div>
    </div>

    <div class="skills-toolbar">
      <div id="skills-filter-row" class="filter-pills-row" role="tablist" aria-label="Filter technologies by category"></div>
      <span class="font-mono" style="font-size:0.72rem;color:var(--text-muted);">Click any technology to inspect repository evidence</span>
    </div>

    <div class="constellation-layout">
      <div id="skill-nodes-grid" class="skill-nodes-grid"></div>
      <aside id="skill-inspector-panel" class="surface-card skill-inspector-panel" aria-live="polite"></aside>
    </div>
  `;

  const filterRow = document.getElementById('skills-filter-row');
  const gridEl = document.getElementById('skill-nodes-grid');
  const inspectorEl = document.getElementById('skill-inspector-panel');

  function renderInspector() {
    const skill = skills.find((s) => s.name === selectedSkillName) || skills[0];
    const matchingProjects = projects.filter((p) => skill.usedIn.includes(p.repoName));
    const iconHtml = skill.icon
      ? `<img src="${escapeHtml(skill.icon)}" alt="${escapeHtml(skill.name)} icon" width="28" height="28">`
      : `<span class="font-mono text-ember" style="font-size:0.72rem;font-weight:700;">${escapeHtml(skill.badgeText || skill.name.slice(0, 3))}</span>`;

    inspectorEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <div class="skill-icon-box" style="width:42px;height:42px;">${iconHtml}</div>
          <div>
            <h3 style="font-family:var(--font-display);font-size:1.2rem;">${escapeHtml(skill.name)}</h3>
            <span class="font-mono" style="font-size:0.7rem;color:var(--text-muted);">${escapeHtml(skill.category)}</span>
          </div>
        </div>
        <span class="mono-tag ${skill.status === 'Used in projects' ? 'is-ember' : 'is-muted'}" style="font-size:0.64rem;">${escapeHtml(skill.status)}</span>
      </div>

      <p class="prose-body" style="font-size:0.88rem;">${escapeHtml(skill.evidence)}</p>

      <div>
        <span class="section-eyebrow" style="font-size:0.66rem;margin-bottom:0.5rem;">CONNECTED REPOSITORIES (${skill.usedIn.length})</span>
        <div class="skill-repo-links">
          ${skill.usedIn
            .map((repo) => {
              const linked = matchingProjects.find((p) => p.repoName === repo);
              if (linked) {
                return `<button type="button" class="btn btn-surface btn-sm open-case-study-btn" data-slug="${escapeHtml(linked.slug)}">${escapeHtml(repo)} · Case Study</button>`;
              }
              return `<a href="https://github.com/dakshcrafts/${encodeURIComponent(repo)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(repo)} ↗</a>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function renderNodes() {
    const visible = activeCategory === 'ALL' ? skills : skills.filter((s) => s.category === activeCategory);
    if (!visible.some((s) => s.name === selectedSkillName) && visible.length) {
      selectedSkillName = visible[0].name;
    }

    gridEl.innerHTML = visible
      .map((s) => {
        const iconHtml = s.icon
          ? `<img src="${escapeHtml(s.icon)}" alt="" width="24" height="24">`
          : `<span class="font-mono text-ember" style="font-size:0.68rem;font-weight:700;">${escapeHtml(s.badgeText || s.name.slice(0, 3))}</span>`;
        return `
        <button type="button" class="skill-node-card ${s.name === selectedSkillName ? 'is-selected' : ''}" data-skill-name="${escapeHtml(s.name)}" data-tilt data-tilt-max="4">
          <div class="skill-node-head">
            <div class="skill-icon-box">${iconHtml}</div>
            <span class="mono-tag ${s.status === 'Used in projects' ? 'is-ember' : 'is-muted'}" style="font-size:0.58rem;padding:0.15rem 0.48rem;">${escapeHtml(s.status)}</span>
          </div>
          <strong style="font-family:var(--font-display);font-size:0.94rem;">${escapeHtml(s.name)}</strong>
          <span class="font-mono" style="font-size:0.66rem;color:var(--text-muted);">${escapeHtml(s.usedIn.slice(0, 2).join(', '))}${s.usedIn.length > 2 ? ` +${s.usedIn.length - 2}` : ''}</span>
        </button>`;
      })
      .join('');

    gridEl.querySelectorAll('[data-skill-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSkillName = btn.getAttribute('data-skill-name');
        renderNodes();
        renderInspector();
      });
    });

    renderInspector();
  }

  function renderFilters() {
    filterRow.innerHTML = categories
      .map((cat) => {
        const count = cat === 'ALL' ? skills.length : skills.filter((s) => s.category === cat).length;
        return `<button type="button" class="filter-pill ${cat === activeCategory ? 'is-active' : ''}" role="tab" aria-selected="${cat === activeCategory}" data-skill-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
      })
      .join('');

    filterRow.querySelectorAll('[data-skill-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-skill-cat');
        renderFilters();
        renderNodes();
      });
    });
  }

  renderFilters();
  renderNodes();
}

/* ==================== 4. PROJECTS (GENUINE SCREENSHOTS + PAYMENT-FOAM REPLICA) ==================== */

function buildScreenshotGallery(project) {
  const first = project.screenshots[0];
  const thumbs = project.screenshots
    .map(
      (shot, idx) => `
      <button type="button" class="screenshot-thumb-btn ${idx === 0 ? 'is-active' : ''}" data-shot-index="${idx}" aria-label="View screenshot ${idx + 1}: ${escapeHtml(shot.alt)}">
        <img src="${escapeHtml(shot.src)}" alt="">
      </button>`
    )
    .join('');

  return `
    <div class="screenshot-gallery" data-project-gallery="${escapeHtml(project.slug)}">
      <div class="screenshot-main-frame">
        <img src="${escapeHtml(first.src)}" alt="${escapeHtml(first.alt)}" class="gallery-active-img">
      </div>
      <p class="font-mono gallery-active-caption" style="font-size:0.7rem;color:var(--text-secondary);">${escapeHtml(first.caption || first.alt)}</p>
      ${project.screenshots.length > 1 ? `<div class="screenshot-thumbs">${thumbs}</div>` : ''}
    </div>`;
}

function buildPaymentFoamStage() {
  return `
    <div id="mockup-payment-form" class="mockup-window" aria-label="Payment-Foam source-accurate interactive preview">
      <div class="window-titlebar">
        <div class="window-dots" aria-hidden="true">
          <span class="window-dot dot-red"></span><span class="window-dot dot-yellow"></span><span class="window-dot dot-green"></span>
        </div>
        <span class="window-title">Payment_Foam.html + payment.css</span>
        <div style="display:flex;align-items:center;gap:0.4rem;">
          <span class="window-badge-live"><span class="live-pulse" aria-hidden="true"></span>FAITHFUL REPLICA</span>
          <button type="button" id="expand-payment-foam-btn" class="stage-tab is-active" style="font-size:0.64rem;">Expand ↗</button>
        </div>
      </div>
      <iframe id="payment-inline-iframe" class="payment-foam-frame" title="Payment-Foam HTML5 and CSS3 Interactive Form"></iframe>
    </div>`;
}

function buildStaticCaseStage(project) {
  return `
    <div class="static-case-preview">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
        <span class="font-mono text-ember" style="font-size:0.7rem;font-weight:700;">SOURCE-VERIFIED CLI CASE STUDY</span>
        <span class="mono-tag is-muted" style="font-size:0.62rem;">${escapeHtml(project.repoName)}</span>
      </div>
      <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.55;">
        ${escapeHtml(project.caseStudy.overview)}
      </p>
      <div class="static-case-meta-row">
        <span class="mono-tag">Entry: Student-Result-Analyzer.py</span>
        <span class="mono-tag">DB: MySQL (student_analyzer)</span>
        <span class="mono-tag">Ops: add · view · edit</span>
      </div>
    </div>`;
}

function buildProjectCardInner(p, isFlagship) {
  let stageHtml = '';
  if (p.mockupId === 'mockup-payment-form') {
    stageHtml = buildPaymentFoamStage();
  } else if (p.screenshots.length > 0) {
    stageHtml = buildScreenshotGallery(p);
  } else {
    stageHtml = buildStaticCaseStage(p);
  }

  return `
    <div class="project-meta">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.45rem;">
        <span class="section-eyebrow">
          <span class="eyebrow-index">[ ${escapeHtml(p.order)} ]</span>
          <span>${escapeHtml(p.contextBadge)}</span>
        </span>
        ${isFlagship ? '<span class="mono-tag is-ember" style="font-size:0.62rem;">FLAGSHIP CASE STUDY</span>' : ''}
      </div>

      <div>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="font-mono" style="font-size:0.74rem;color:var(--text-muted);margin-top:0.2rem;">${escapeHtml(p.subtitle)}</p>
      </div>

      <p class="prose-body" style="font-size:0.9rem;">${escapeHtml(p.summary)}</p>

      <div class="project-tags">
        ${p.tags.map((t) => `<span class="mono-tag">${escapeHtml(t)}</span>`).join('')}
      </div>

      <ul class="project-highlights">
        ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>

      <div class="project-actions">
        <button type="button" class="btn btn-ember btn-sm open-case-study-btn" data-slug="${escapeHtml(p.slug)}" data-cursor="CASE STUDY">Case Study</button>
        <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-sm" data-cursor="REPO">GitHub Repo</a>
        ${p.videoDemoUrl ? `<a href="${escapeHtml(p.videoDemoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" data-cursor="DEMO">Video Demo</a>` : ''}
      </div>
    </div>

    <div class="project-stage">${stageHtml}</div>`;
}

function renderProjects() {
  const root = document.getElementById('projects-root');
  if (!root) return;

  const flagship = PORTFOLIO_DATA.projects.find((p) => p.flagship) || PORTFOLIO_DATA.projects[0];
  const secondary = PORTFOLIO_DATA.projects.filter((p) => p.slug !== flagship.slug);

  root.innerHTML = `
    <article class="flagship-card" data-tilt data-tilt-max="3" data-reveal data-project-slug="${escapeHtml(flagship.slug)}">
      ${buildProjectCardInner(flagship, true)}
    </article>

    <div id="projects-pin-section" class="projects-pin-section">
      <div class="projects-track-toolbar">
        <div class="section-eyebrow">
          <span class="eyebrow-pip" aria-hidden="true"></span>
          <span>HORIZONTAL ENGINEERING SHOWCASE (${secondary.length} VERIFIED PROJECTS)</span>
        </div>
        <div style="display:flex;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <div class="filter-pills-row">
            ${secondary
              .map(
                (p, i) => `
              <button type="button" class="filter-pill ${i === 0 ? 'is-active' : ''}" data-jump-slide="${i}">${escapeHtml(p.order)}. ${escapeHtml(p.title)}</button>`
              )
              .join('')}
          </div>
          <div style="display:inline-flex;gap:0.35rem;">
            <button type="button" id="proj-prev-btn" class="icon-btn" aria-label="Scroll projects left">‹</button>
            <button type="button" id="proj-next-btn" class="icon-btn" aria-label="Scroll projects right">›</button>
          </div>
        </div>
      </div>

      <div id="projects-horizontal-track" class="projects-horizontal-track" tabindex="0" aria-label="Horizontally scrollable project cards">
        ${secondary
          .map(
            (p) => `
          <article class="project-slide-card" data-project-slug="${escapeHtml(p.slug)}">
            ${buildProjectCardInner(p, false)}
          </article>`
          )
          .join('')}
      </div>
    </div>
  `;

  // Inject source-accurate Payment-Foam srcdoc safely via DOM property
  const inlineFrame = document.getElementById('payment-inline-iframe');
  if (inlineFrame) {
    inlineFrame.srcdoc = PAYMENT_FOAM_SRCDOC;
  }

  // Bind screenshot thumbnail switching across flagship + horizontal cards
  root.querySelectorAll('[data-project-slug]').forEach((card) => {
    const slug = card.getAttribute('data-project-slug');
    const project = PORTFOLIO_DATA.projects.find((item) => item.slug === slug);
    if (!project || !project.screenshots.length) return;

    const thumbs = card.querySelectorAll('[data-shot-index]');
    const mainImg = card.querySelector('.gallery-active-img');
    const mainCaption = card.querySelector('.gallery-active-caption');
    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-shot-index'));
        const shot = project.screenshots[idx];
        if (!shot || !mainImg) return;
        mainImg.src = shot.src;
        mainImg.alt = shot.alt;
        if (mainCaption) mainCaption.textContent = shot.caption || shot.alt;
        thumbs.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });
  });

  // Smooth horizontal track navigation via quick-jump pills & prev/next buttons
  const jumpBtns = root.querySelectorAll('[data-jump-slide]');
  const trackEl = document.getElementById('projects-horizontal-track');
  jumpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-jump-slide'));
      jumpBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      const targetSlide = trackEl?.children[idx];
      if (!targetSlide || !trackEl) return;
      if (window.innerWidth > 720) {
        trackEl.scrollTo({ left: targetSlide.offsetLeft, behavior: 'smooth' });
      } else {
        targetSlide.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.getElementById('proj-prev-btn')?.addEventListener('click', () => {
    const step = trackEl?.querySelector('.project-slide-card')?.offsetWidth || 680;
    trackEl?.scrollBy({ left: -(step + 22), behavior: 'smooth' });
  });
  document.getElementById('proj-next-btn')?.addEventListener('click', () => {
    const step = trackEl?.querySelector('.project-slide-card')?.offsetWidth || 680;
    trackEl?.scrollBy({ left: step + 22, behavior: 'smooth' });
  });
}

/* ==================== 5. GITHUB STATS, LANGUAGE BAR & REPOS ==================== */

function renderGithubSection(repos, statusText) {
  const root = document.getElementById('github-root');
  if (!root) return;

  const { github } = PORTFOLIO_DATA;
  const stats = github.verifiedStats;

  root.innerHTML = `
    <div class="github-top-bar">
      <div>
        <div class="section-eyebrow">
          <span class="eyebrow-index">[ 04 / GITHUB ACTIVITY ]</span>
          <span>VERIFIED METRICS &amp; LIVE REPOSITORIES</span>
        </div>
        <h2 class="section-title" style="margin-top:0.45rem;">Open Source &amp; Engineering Output.</h2>
        <p class="section-lead" style="margin-top:0.35rem;">Verified metrics synced from <code>@${escapeHtml(github.username)}</code> pipeline (${escapeHtml(stats.syncedAt)}) paired with live GitHub REST API repository discovery.</p>
      </div>
      <a href="${escapeHtml(github.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ember btn-sm" data-cursor="GITHUB">View GitHub Profile ↗</a>
    </div>

    <div class="github-kpi-grid">
      <div class="github-kpi-card"><span class="font-mono" style="font-size:0.68rem;color:var(--text-muted);">PUBLIC REPOS</span><strong class="github-kpi-val">${stats.publicRepos}</strong></div>
      <div class="github-kpi-card"><span class="font-mono" style="font-size:0.68rem;color:var(--text-muted);">TOTAL STARS</span><strong class="github-kpi-val">${stats.totalStars}</strong></div>
      <div class="github-kpi-card"><span class="font-mono" style="font-size:0.68rem;color:var(--text-muted);">1Y CONTRIBUTIONS</span><strong class="github-kpi-val text-ember">${stats.contributions1Y}</strong></div>
      <div class="github-kpi-card"><span class="font-mono" style="font-size:0.68rem;color:var(--text-muted);">1Y COMMITS</span><strong class="github-kpi-val">${stats.commits1Y}</strong></div>
      <div class="github-kpi-card"><span class="font-mono" style="font-size:0.68rem;color:var(--text-muted);">LONGEST STREAK</span><strong class="github-kpi-val">${stats.longestStreakDays}d</strong></div>
    </div>

    <div>
      <div class="section-eyebrow" style="font-size:0.68rem;margin-bottom:0.5rem;">OWNED REPOSITORIES LANGUAGE BREAKDOWN</div>
      <div class="lang-bar-track" role="img" aria-label="Language distribution across owned repositories">
        ${stats.languages
          .map((l) => `<span style="width:${l.pct}%;background-color:${l.color};display:block;" title="${escapeHtml(l.name)} ${l.pct}%"></span>`)
          .join('')}
      </div>
      <div class="lang-legend">
        ${stats.languages
          .map(
            (l) => `
          <span style="display:inline-flex;align-items:center;gap:0.35rem;">
            <span style="width:8px;height:8px;border-radius:99px;background-color:${l.color};display:inline-block;"></span>
            <span>${escapeHtml(l.name)} ${l.pct}%</span>
          </span>`
          )
          .join('')}
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:0.9rem;">
      ${stats.statsSvgs
        .map(
          (svg) => `
        <figure style="background:var(--bg-code);border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:0.75rem;">
          <img src="${escapeHtml(svg.src)}" alt="${escapeHtml(svg.title)}" loading="lazy" style="width:100%;border-radius:var(--radius-xs);">
        </figure>`
        )
        .join('')}
    </div>

    <div class="github-status-banner" role="status">${escapeHtml(statusText)}</div>

    <div class="repos-grid">
      ${repos
        .map(
          (r) => `
        <a href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener noreferrer" class="repo-card" data-cursor="OPEN">
          <div>
            <div class="repo-card-title">
              <span>${escapeHtml(r.name)}</span>
              ${r.language ? `<span class="mono-tag is-ember" style="font-size:0.62rem;">${escapeHtml(r.language)}</span>` : ''}
            </div>
            <p class="repo-card-desc" style="margin-top:0.4rem;">${escapeHtml(r.description || 'Public repository on GitHub.')}</p>
          </div>
          <div class="repo-card-meta">
            <span>Stars: ${Number(r.stargazers_count ?? 0)}</span>
            <span>${r.pushed_at ? `Updated ${escapeHtml(String(r.pushed_at).slice(0, 10))}` : 'GitHub Repo'}</span>
          </div>
        </a>`
        )
        .join('')}
    </div>
  `;

  observeReveals(root);
}

async function initGithubActivity() {
  const { username, fallbackRepos } = PORTFOLIO_DATA.github;
  renderGithubSection(fallbackRepos, `Showing verified repository snapshot for @${username} while checking GitHub API...`);

  try {
    const cachedRaw = sessionStorage.getItem(GITHUB_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.ts < GITHUB_CACHE_TTL_MS && Array.isArray(cached.repos) && cached.repos.length) {
        renderGithubSection(cached.repos, `Loaded ${cached.repos.length} public non-fork repositories via GitHub REST API (cached).`);
        return;
      }
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=12`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.json();
    const repos = (Array.isArray(raw) ? raw : []).filter((r) => !r.fork).slice(0, 8);
    if (!repos.length) throw new Error('Empty repository list');

    try {
      sessionStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify({ ts: Date.now(), repos }));
    } catch {
      // Ignore quota errors
    }

    renderGithubSection(repos, `Live public GitHub API connected — displaying ${repos.length} active repositories.`);
  } catch {
    renderGithubSection(
      fallbackRepos,
      `GitHub API unavailable or rate-limited — displaying verified local snapshot for @${username}.`
    );
  }
}

/* ==================== 6. CREDENTIALS & 3D CERTIFICATE GALLERY ==================== */

function renderCredentialsAndCertificates() {
  const credRoot = document.getElementById('credentials-root');
  const galleryRoot = document.getElementById('cert-gallery-shell');

  if (credRoot) {
    credRoot.innerHTML = `
      <div class="credentials-grid" data-reveal>
        ${PORTFOLIO_DATA.credentials
          .map(
            (c) => `
          <article class="surface-card credential-card" data-tilt data-tilt-max="4">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
              <span class="font-mono text-ember" style="font-size:0.68rem;font-weight:700;">${escapeHtml(c.tag)}</span>
              <span class="font-mono" style="font-size:0.68rem;color:var(--text-muted);">${escapeHtml(c.subtitle)}</span>
            </div>
            <h3 style="font-family:var(--font-display);font-size:1.12rem;">${escapeHtml(c.title)}</h3>
            <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.55;">${escapeHtml(c.detail)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:auto;">
              <a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-sm">${escapeHtml(c.linkLabel)} ↗</a>
              ${c.secondaryUrl ? `<a href="${escapeHtml(c.secondaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(c.secondaryLabel)} ↗</a>` : ''}
            </div>
          </article>`
          )
          .join('')}
      </div>
    `;
  }

  if (!galleryRoot) return;
  const items = PORTFOLIO_DATA.certificates;
  if (!items.length) return;

  let activeCat = 'ALL';
  const categories = ['ALL', ...new Set(items.map((c) => c.category))];

  galleryRoot.innerHTML = `
    <div class="certs-toolbar">
      <div id="cert-filters-root" class="filter-pills-row" role="tablist" aria-label="Certificate category filters"></div>
      <div style="display:inline-flex;align-items:center;gap:0.5rem;">
        <button type="button" id="cert-prev-btn" class="icon-btn" aria-label="Scroll certificates left">‹</button>
        <span id="cert-counter" class="font-mono" style="font-size:0.72rem;color:var(--text-secondary);">6 certificates</span>
        <button type="button" id="cert-next-btn" class="icon-btn" aria-label="Scroll certificates right">›</button>
      </div>
    </div>
    <div id="certs-3d-track" class="certs-3d-track" tabindex="0" aria-label="Horizontally scrollable 3D certificate gallery"></div>
  `;

  const filtersRoot = document.getElementById('cert-filters-root');
  const trackEl = document.getElementById('certs-3d-track');
  const counterEl = document.getElementById('cert-counter');

  function drawCards() {
    const filtered = activeCat === 'ALL' ? items : items.filter((c) => c.category === activeCat);
    if (counterEl) counterEl.textContent = `${filtered.length} certificates`;

    trackEl.innerHTML = filtered
      .map(
        (c) => `
      <article class="cert-card-3d" data-tilt data-tilt-max="5">
        <button type="button" class="cert-thumb-btn ${c.isBadge ? 'is-badge' : ''} open-cert-btn" data-cert-id="${escapeHtml(c.id)}" aria-label="Preview ${escapeHtml(c.title)}">
          <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.alt)}">
        </button>
        <div class="cert-body">
          <div><span class="mono-tag is-ember" style="font-size:0.6rem;">${escapeHtml(c.category)}</span></div>
          <h3 class="cert-title">${escapeHtml(c.title)}</h3>
          <p class="cert-org">${escapeHtml(c.organization)} · ${escapeHtml(c.event)}</p>
          <div class="cert-foot">
            <span>${escapeHtml(c.date || 'Verified')}</span>
            <span style="display:inline-flex;align-items:center;gap:0.65rem;">
              ${c.credentialUrl ? `<a href="${escapeHtml(c.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono" style="font-size:0.7rem;color:var(--text-primary);">Verify ↗</a>` : ''}
              <button type="button" class="font-mono text-ember open-cert-btn" data-cert-id="${escapeHtml(c.id)}" style="font-size:0.7rem;">Full View ›</button>
            </span>
          </div>
        </div>
      </article>`
      )
      .join('');
    trackEl.scrollLeft = 0;
  }

  function drawFilters() {
    filtersRoot.innerHTML = categories
      .map((cat) => {
        const count = cat === 'ALL' ? items.length : items.filter((c) => c.category === cat).length;
        return `<button type="button" class="filter-pill ${cat === activeCat ? 'is-active' : ''}" role="tab" aria-selected="${cat === activeCat}" data-cert-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
      })
      .join('');

    filtersRoot.querySelectorAll('[data-cert-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-cert-cat');
        drawFilters();
        drawCards();
      });
    });
  }

  document.getElementById('cert-prev-btn')?.addEventListener('click', () => {
    trackEl.scrollBy({ left: -340, behavior: 'smooth' });
  });
  document.getElementById('cert-next-btn')?.addEventListener('click', () => {
    trackEl.scrollBy({ left: 340, behavior: 'smooth' });
  });

  drawFilters();
  drawCards();
}

/* ==================== 7. JOURNEY ==================== */

function renderJourney() {
  const root = document.getElementById('journey-root');
  if (!root) return;

  root.innerHTML = `
    <div class="journey-shell">
      <svg class="journey-branch-svg" viewBox="0 0 1200 44" preserveAspectRatio="none" aria-hidden="true">
        <path class="svg-draw-path" d="M 10 22 L 320 22 C 370 22 390 8 440 8 L 760 8 C 810 8 830 22 880 22 L 1190 22" fill="none" stroke="#F16A3B" stroke-width="2" stroke-linecap="round" />
        <circle cx="14" cy="22" r="5" fill="#F16A3B" />
        <circle cx="440" cy="8" r="5" fill="#F16A3B" />
        <circle cx="880" cy="22" r="5" fill="#F16A3B" />
        <circle cx="1186" cy="22" r="5" fill="#EDEBE6" />
      </svg>

      <div class="journey-list">
        ${PORTFOLIO_DATA.journey
          .map(
            (item) => `
          <article class="journey-card" data-reveal data-tilt data-tilt-max="4">
            <div class="journey-card-top">
              <span class="journey-branch">git:${escapeHtml(item.branch)}</span>
              <span class="mono-tag ${item.stage === 'active' || item.stage === 'goal' ? 'is-ember' : 'is-muted'}" style="font-size:0.62rem;">${escapeHtml(item.status)}</span>
            </div>
            <h3 class="principle-title">${escapeHtml(item.title)}</h3>
            <p class="principle-desc">${escapeHtml(item.desc)}</p>
          </article>`
          )
          .join('')}
      </div>
    </div>
  `;
}

/* ==================== 8. DEDICATED RESUME DOCUMENT SECTION ==================== */

function renderResume() {
  const root = document.getElementById('resume-root');
  if (!root) return;

  const { resume, assets, meta, contact } = PORTFOLIO_DATA;
  const pdfReady = assets.resume.available;

  const actionButtons = pdfReady
    ? `<div class="resume-actions-row">
         <a href="${escapeHtml(assets.resume.path)}" download="${escapeHtml(assets.resume.filename)}" class="btn btn-ember btn-magnetic" data-cursor="DOWNLOAD">
           <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
           <span>${escapeHtml(assets.resume.downloadLabel)}</span>
         </a>
         <a href="${escapeHtml(assets.resume.path)}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-magnetic" data-cursor="VIEW PDF">
           <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
           <span>${escapeHtml(assets.resume.viewLabel)}</span>
         </a>
       </div>`
    : `<div class="resume-actions-row">
         <span class="mono-tag is-muted">PDF Resume Pending Upload (${escapeHtml(assets.resume.filename)})</span>
         <a href="#contact" class="btn btn-surface btn-sm">Request via Email</a>
       </div>`;

  const embeddedPdfViewer = pdfReady
    ? `<div class="resume-paper-frame" data-reveal>
         <div class="resume-viewer-bar">
           <div style="display:flex;align-items:center;gap:0.65rem;">
             <div class="window-dots" aria-hidden="true">
               <span class="window-dot dot-red"></span>
               <span class="window-dot dot-yellow"></span>
               <span class="window-dot dot-green"></span>
             </div>
             <span class="font-mono" style="font-size:0.74rem;color:var(--text-secondary);">${escapeHtml(assets.resume.filename)}</span>
           </div>
           <span class="mono-tag is-ember" style="font-size:0.62rem;">ACTUAL PDF DOCUMENT</span>
         </div>

         <div class="resume-pdf-container">
           <object
             id="resume-pdf-object"
             data="${escapeHtml(assets.resume.path)}#view=FitH"
             type="application/pdf"
             class="resume-pdf-frame"
             aria-label="Embedded PDF preview of ${escapeHtml(assets.resume.filename)}"
           >
             <div class="resume-pdf-fallback">
               <p style="font-size:0.9rem;color:var(--text-primary);font-weight:600;">Inline PDF preview is unavailable on this browser.</p>
               <p style="font-size:0.84rem;max-width:46ch;">Use the buttons below to view or download the original <code>${escapeHtml(assets.resume.filename)}</code> directly.</p>
               <div class="resume-actions-row" style="justify-content:center;">
                 <a href="${escapeHtml(assets.resume.path)}" download="${escapeHtml(assets.resume.filename)}" class="btn btn-ember btn-sm">${escapeHtml(assets.resume.downloadLabel)}</a>
                 <a href="${escapeHtml(assets.resume.path)}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-sm">${escapeHtml(assets.resume.viewLabel)} ↗</a>
               </div>
             </div>
           </object>
         </div>
       </div>`
    : '';

  root.innerHTML = `
    <div class="resume-shell">
      <div class="resume-editorial-header" data-reveal>
        <div>
          <div class="section-eyebrow">
            <span class="eyebrow-index">[ 07 / RESUME ]</span>
            <span>OFFICIAL DOCUMENT &amp; CREDENTIAL DOSSIER</span>
          </div>
          <h2 class="section-title" style="margin-top:0.4rem;">RESUME.</h2>
        </div>
        ${actionButtons}
      </div>

      ${embeddedPdfViewer}
      <div class="resume-doc-footer" style="border-top:0;padding-top:0;">
        <span class="font-mono" style="font-size:0.74rem;color:var(--text-muted);">File: <code>${escapeHtml(assets.resume.path)}</code> · Native browser zoom &amp; print controls enabled</span>
        <a href="${escapeHtml(meta.githubProfileUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono text-ember" style="font-size:0.74rem;">Verify Source on github.com/${escapeHtml(meta.githubUsername)} ↗</a>
      </div>
    </div>
  `;
}

/* ==================== 9. CONTACT & FOOTER ==================== */

function renderContactAndFooter() {
  const contactRoot = document.getElementById('contact-root');
  const footerRoot = document.getElementById('footer-root');
  const { contact, identity, meta } = PORTFOLIO_DATA;

  if (contactRoot) {
    contactRoot.innerHTML = `
      <div class="section-head" data-reveal>
        <div class="section-eyebrow">
          <span class="eyebrow-index">[ 08 / CONTACT ]</span>
          <span>VERIFIED CHANNELS &amp; PROFILES</span>
        </div>
        <h2 class="section-title">Connect &amp; Collaborate.</h2>
        <p class="section-lead">Reach out directly by email or inspect profiles across GitHub, LinkedIn, LeetCode, GeeksforGeeks, and cloud communities.</p>
      </div>

      <div class="contact-grid">
        <form id="contact-mailto-form" class="contact-form-card" novalidate data-reveal>
          <div class="form-field">
            <label class="form-label" for="contact-name">Your Name</label>
            <input id="contact-name" name="name" type="text" class="form-input" placeholder="Enter your name" required>
          </div>
          <div class="form-field">
            <label class="form-label" for="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" type="text" class="form-input" placeholder="Project, hackathon, or engineering inquiry" required>
          </div>
          <div class="form-field">
            <label class="form-label" for="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="4" class="form-textarea" placeholder="Write a concise message..." required></textarea>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
            <button type="submit" class="btn btn-ember btn-sm btn-magnetic">Compose Email</button>
            <button type="button" class="btn btn-surface btn-sm" data-copy="${escapeHtml(contact.email)}">Copy Email</button>
          </div>
          <p id="contact-form-status" class="form-status" role="status" aria-live="polite">${escapeHtml(contact.note)}</p>
        </form>

        <div style="display:flex;flex-direction:column;gap:0.9rem;" data-reveal>
          <div class="social-links-grid">
            ${contact.socials
              .map(
                (s) => `
              <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-card" data-cursor="VISIT">
                <div>
                  <div class="social-net">${escapeHtml(s.name)}</div>
                  <div class="social-handle">${escapeHtml(s.handle)}</div>
                </div>
                <span class="font-mono text-ember" aria-hidden="true">↗</span>
              </a>`
              )
              .join('')}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
            <button type="button" class="btn btn-outline btn-sm" data-copy="${escapeHtml(meta.githubUsername)}">Copy GitHub (@${escapeHtml(meta.githubUsername)})</button>
            <a href="mailto:${escapeHtml(contact.email)}" class="btn btn-surface btn-sm">${escapeHtml(contact.email)}</a>
          </div>
        </div>
      </div>
    `;
  }

  if (footerRoot) {
    const year = new Date().getFullYear();
    footerRoot.innerHTML = `
      <div class="footer-top">
        <div>
          <div class="brand-logo">
            <span>${escapeHtml(identity.brandName)}</span>
            <span class="brand-dot" aria-hidden="true"></span>
          </div>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-top:0.3rem;">${escapeHtml(identity.name)} — ${escapeHtml(identity.positioning)}</p>
        </div>
        <div style="display:flex;gap:2rem;flex-wrap:wrap;">
          <div>
            <span class="section-eyebrow" style="font-size:0.64rem;">LOCATION</span>
            <p style="font-size:0.84rem;font-weight:600;margin-top:0.2rem;">${escapeHtml(meta.location)}</p>
          </div>
          <div>
            <span class="section-eyebrow" style="font-size:0.64rem;">LOCAL TIME</span>
            <p class="delhi-live-clock font-mono" style="font-size:0.84rem;font-weight:600;margin-top:0.2rem;">--:--:-- IST</p>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${year} ${escapeHtml(identity.name.toUpperCase())} (${escapeHtml(identity.brandName)}).</span>
        <span>${escapeHtml(identity.motto.toUpperCase())}</span>
      </div>
    `;
  }
}

/* ==================== 10. MODALS & UTILITIES ==================== */

function initCaseStudyModal(soundEngine) {
  const modal = document.getElementById('case-study-modal');
  const closeBtn = document.getElementById('cs-modal-close');
  const eyebrowEl = document.getElementById('cs-modal-eyebrow');
  const titleEl = document.getElementById('cs-modal-title');
  const bodyEl = document.getElementById('cs-modal-body');
  const footerEl = document.getElementById('cs-modal-footer');
  if (!modal || !closeBtn || !bodyEl) return;

  let lastTrigger = null;

  function closeModal() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    getLenis()?.start?.();
    if (window.location.hash.startsWith('#case-study/')) {
      history.replaceState(null, '', '#work');
    }
    lastTrigger?.focus();
  }

  function openCaseStudy(slug, triggerEl = null) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);
    if (!project) return;
    lastTrigger = triggerEl || document.activeElement;

    eyebrowEl.textContent = `[ CASE STUDY ${project.order} ] · ${project.contextBadge}`;
    titleEl.textContent = `${project.title} — ${project.subtitle}`;

    const cs = project.caseStudy;
    const firstNode = cs.architectureNodes[0];

    bodyEl.innerHTML = `
      <div class="cs-section"><h3>1. Overview</h3><p class="prose-body">${escapeHtml(cs.overview)}</p></div>
      <div class="cs-section"><h3>2. Problem</h3><p class="prose-body">${escapeHtml(cs.problem)}</p></div>
      <div class="cs-section"><h3>3. Approach &amp; Solution</h3><p class="prose-body">${escapeHtml(cs.approach)}</p></div>
      <div class="cs-section">
        <h3>4. Architecture Workflow (Interactive Nodes)</h3>
        <div class="cs-arch-nodes">
          ${cs.architectureNodes
            .map(
              (n, i) => `
            <button type="button" class="cs-arch-btn ${i === 0 ? 'is-active' : ''}" data-node-idx="${i}">
              <span class="font-mono text-ember" style="font-size:0.66rem;">STEP ${escapeHtml(n.step)}</span>
              <strong style="font-size:0.86rem;">${escapeHtml(n.label)}</strong>
              <span class="font-mono" style="font-size:0.64rem;color:var(--text-muted);">${escapeHtml(n.tech)}</span>
            </button>`
            )
            .join('')}
        </div>
        <div id="cs-arch-detail" class="cs-arch-detail">${firstNode ? escapeHtml(firstNode.detail) : ''}</div>
      </div>
      <div class="cs-section">
        <h3>5. Main Features</h3>
        <ul class="project-highlights">${cs.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
      </div>
      <div class="cs-section">
        <h3>6. Technology Choices</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.6rem;">
          ${cs.techChoices
            .map(
              (t) => `
            <div style="padding:0.75rem;border-radius:var(--radius-sm);background:var(--bg-code);border:1px solid var(--border-subtle);">
              <strong class="font-mono" style="font-size:0.78rem;display:block;margin-bottom:0.2rem;">${escapeHtml(t.name)}</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(t.reason)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
      ${
        project.screenshots.length
          ? `<div class="cs-section">
              <h3>7. Genuine Project Visuals</h3>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0.75rem;">
                ${project.screenshots
                  .map(
                    (s) => `
                  <figure style="background:var(--bg-code);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);overflow:hidden;">
                    <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.alt)}" loading="lazy" style="width:100%;aspect-ratio:16/10;object-fit:cover;">
                    <figcaption class="font-mono" style="padding:0.5rem 0.65rem;font-size:0.68rem;color:var(--text-secondary);">${escapeHtml(s.caption || s.alt)}</figcaption>
                  </figure>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
      <div class="cs-section">
        <h3>8. Challenges &amp; Lessons</h3>
        <ul class="project-highlights">${cs.challengesAndLessons.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
      </div>
    `;

    footerEl.innerHTML = `
      <button type="button" id="cs-back-btn" class="btn btn-surface btn-sm">← Back to Projects</button>
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
        ${project.videoDemoUrl ? `<a href="${escapeHtml(project.videoDemoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Video Demo</a>` : ''}
        <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ember btn-sm">Open GitHub Repository ↗</a>
      </div>
    `;

    const nodeBtns = bodyEl.querySelectorAll('[data-node-idx]');
    const detailEl = bodyEl.querySelector('#cs-arch-detail');
    nodeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-node-idx'));
        const node = cs.architectureNodes[idx];
        nodeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (detailEl && node) detailEl.textContent = node.detail;
        soundEngine?.playClick(580);
      });
    });

    footerEl.querySelector('#cs-back-btn')?.addEventListener('click', closeModal);

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    getLenis()?.stop?.();
    if (window.location.hash !== `#case-study/${slug}`) {
      history.replaceState(null, '', `#case-study/${slug}`);
    }
    closeBtn.focus();
    soundEngine?.playClick(640);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-case-study-btn');
    if (btn) openCaseStudy(btn.getAttribute('data-slug'), btn);
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  const handleHashRoute = () => {
    if (window.location.hash.startsWith('#case-study/')) {
      openCaseStudy(window.location.hash.replace('#case-study/', '').trim());
    }
  };
  window.addEventListener('hashchange', handleHashRoute);
  handleHashRoute();
}

function initCertificateModal(soundEngine) {
  const modal = document.getElementById('cert-modal');
  const closeBtn = document.getElementById('cert-modal-close');
  const titleEl = document.getElementById('cert-modal-title');
  const imgEl = document.getElementById('cert-modal-img');
  const metaEl = document.getElementById('cert-modal-meta');
  const verifyEl = document.getElementById('cert-modal-verify');
  const downloadEl = document.getElementById('cert-modal-download');
  if (!modal || !closeBtn) return;

  let lastTrigger = null;

  function close() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    getLenis()?.start?.();
    lastTrigger?.focus();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-cert-btn');
    if (!btn) return;
    const cert = PORTFOLIO_DATA.certificates.find((c) => c.id === btn.getAttribute('data-cert-id'));
    if (!cert) return;

    lastTrigger = btn;
    titleEl.textContent = cert.title;
    imgEl.src = cert.image;
    imgEl.alt = cert.alt;
    imgEl.style.background = cert.isBadge ? '#F4F2ED' : '';
    imgEl.style.padding = cert.isBadge ? '1.25rem' : '';
    metaEl.textContent = `${cert.organization} · ${cert.event} (${cert.date || 'Verified'})`;
    downloadEl.href = cert.image;
    if (verifyEl) {
      if (cert.credentialUrl) {
        verifyEl.href = cert.credentialUrl;
        verifyEl.hidden = false;
      } else {
        verifyEl.hidden = true;
      }
    }

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    getLenis()?.stop?.();
    closeBtn.focus();
    soundEngine?.playClick(540);
  });

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function initUtilities(soundEngine) {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const val = btn.getAttribute('data-copy');
    if (!val) return;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(val).then(() => {
        showToast(`Copied ${val} to clipboard`);
        soundEngine.playClick(760);
      }).catch(() => {
        showToast(`Value: ${val}`);
      });
    } else {
      showToast(`Value: ${val}`);
    }
  });

  const form = document.getElementById('contact-mailto-form');
  const statusEl = document.getElementById('contact-form-status');
  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#contact-name')?.value.trim() || '';
      const subject = form.querySelector('#contact-subject')?.value.trim() || '';
      const message = form.querySelector('#contact-message')?.value.trim() || '';

      if (!name || !subject || !message) {
        statusEl.className = 'form-status is-error';
        statusEl.textContent = 'Please complete your name, subject, and message before composing.';
        return;
      }

      const mailto = `mailto:${encodeURIComponent(PORTFOLIO_DATA.contact.email)}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`Hi Daksh,\n\n${message}\n\n— ${name}`)}`;
      statusEl.className = 'form-status is-ok';
      statusEl.textContent = `Opening your email client to send to ${PORTFOLIO_DATA.contact.email}...`;
      soundEngine.playClick(680);
      window.location.href = mailto;
    });
  }

  const soundBtn = document.querySelector('.sound-toggle-btn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEngine.init();
      soundEngine.enabled = !soundEngine.enabled;
      soundBtn.classList.toggle('is-active', soundEngine.enabled);
      soundBtn.setAttribute('aria-pressed', String(soundEngine.enabled));
      soundBtn.setAttribute('aria-label', soundEngine.enabled ? 'Disable tactile audio feedback' : 'Enable tactile audio feedback');
      if (soundEngine.enabled) {
        soundEngine.playClick(660);
        showToast('Tactile audio feedback enabled');
      } else {
        showToast('Audio feedback muted');
      }
    });
  }

  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.querySelector('.mobile-drawer-close');
  const drawerLinks = document.querySelectorAll('.mobile-drawer-link');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    getLenis()?.stop?.();
    mobileClose?.focus();
    soundEngine.playClick(500);
  }

  function closeDrawer() {
    if (!mobileDrawer || !mobileDrawer.classList.contains('is-open')) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    getLenis()?.start?.();
    mobileToggle?.focus();
  }

  mobileToggle?.addEventListener('click', openDrawer);
  mobileClose?.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const soundEngine = new SoundEngine();

  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderCredentialsAndCertificates();
  renderJourney();
  renderResume();
  renderContactAndFooter();

  initScene3D();
  initCursor();
  initAnimations();
  initProjectMockups(soundEngine);
  initCaseStudyModal(soundEngine);
  initCertificateModal(soundEngine);
  initUtilities(soundEngine);
  initGithubActivity();

  document.querySelectorAll('img').forEach((img) => {
    if (!img.hasAttribute('decoding')) img.decoding = 'async';
  });
});
