/**
 * DAKSHU 3.0 Natural Smooth Scroll & Optimized Animation Controller
 *
 * Root-cause scroll fixes:
 * - Uses 100% native browser scrolling (zero wheel hijacking, zero iframe/PDF wheel freezes)
 * - Single unified passive scroll listener throttled by requestAnimationFrame
 * - IntersectionObserver pauses offscreen marquee, pipeline timers & reveals once shown
 * - Lightweight one-shot GSAP ScrollTrigger reveals (zero pin lockups, zero continuous scrub)
 * - Cleans up listeners and triggers on unload
 */

let revealObserver = null;

export function getLenis() {
  return null;
}

export function observeReveals(root = document) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = root.querySelectorAll('[data-reveal]:not(.is-revealed)');
  if (!elements.length) return;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );
  }

  elements.forEach((el) => revealObserver.observe(el));
}

export function initAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initUnifiedScrollManager(prefersReduced);
  initActiveSectionNav();
  initSmoothAnchorNavigation(prefersReduced);
  initOffscreenAnimationGuards(prefersReduced);
  initLocalTime();
  initHeroCodeAndPipeline(prefersReduced);
  init3DTilt(prefersReduced);
  initMagneticControls(prefersReduced);

  if (!prefersReduced) {
    document.documentElement.classList.add('reveal-ready');
  }
  observeReveals(document);

  requestAnimationFrame(() => {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.classList.add('is-revealed');
      }
    });
  });

  if (!prefersReduced) {
    initGsapOneShotReveals();
  }
}

function initUnifiedScrollManager(prefersReduced) {
  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const backBtn = document.querySelector('.back-to-top-btn');

  let ticking = false;
  let lastScrolled = null;
  let lastBackVisible = null;
  let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

  const recomputeDocHeight = () => {
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };

  window.addEventListener('resize', recomputeDocHeight, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(recomputeDocHeight);
    ro.observe(document.body);
  }

  const update = () => {
    ticking = false;
    const y = window.scrollY;

    const scrolled = y > 28;
    if (scrolled !== lastScrolled) {
      lastScrolled = scrolled;
      header?.classList.toggle('is-scrolled', scrolled);
    }

    const backVisible = y > 440;
    if (backVisible !== lastBackVisible) {
      lastBackVisible = backVisible;
      backBtn?.classList.toggle('is-visible', backVisible);
    }

    if (progressBar) {
      const ratio = Math.min(1, Math.max(0, y / cachedMaxScroll));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  backBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
}

function initSmoothAnchorNavigation(prefersReduced) {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash.length < 2 || hash.startsWith('#case-study/')) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
}

function initOffscreenAnimationGuards(prefersReduced) {
  if (prefersReduced || !('IntersectionObserver' in window)) return;
  const marquee = document.querySelector('.skills-marquee-shell');
  if (!marquee) return;

  const observer = new IntersectionObserver(
    (entries) => {
      marquee.classList.toggle('is-in-view', Boolean(entries[0]?.isIntersecting));
    },
    { threshold: 0.05 }
  );
  observer.observe(marquee);
}

function initGsapOneShotReveals() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-copy-col > *', {
    y: 16,
    opacity: 0,
    duration: 0.55,
    stagger: 0.05,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });

  gsap.from('.hero-spatial-stage', {
    y: 18,
    opacity: 0,
    duration: 0.65,
    delay: 0.08,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });

  document.querySelectorAll('.svg-draw-path').forEach((path) => {
    const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 420;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 0.95,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path.closest('section') || path,
        start: 'top 82%',
        once: true,
      },
    });
  });

  const resumeDoc = document.querySelector('.resume-paper-frame');
  if (resumeDoc) {
    gsap.from(resumeDoc, {
      y: 20,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#resume',
        start: 'top 84%',
        once: true,
      },
    });
  }

  window.addEventListener(
    'pagehide',
    () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    },
    { once: true }
  );
}

function initActiveSectionNav() {
  const sections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.header-nav .nav-link[data-nav]');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('data-nav') === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-30% 0px -54% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initHeroCodeAndPipeline(prefersReduced) {
  const codeLines = document.querySelectorAll('.hero-code-line');
  const nodes = document.querySelectorAll('.hero-pipeline-node');
  if (!codeLines.length && !nodes.length) return;

  let index = 0;
  const applyStep = (step) => {
    if (codeLines.length) {
      codeLines.forEach((line, idx) => line.classList.toggle('is-active', idx === step % codeLines.length));
    }
    if (nodes.length) {
      nodes.forEach((node, idx) => node.classList.toggle('is-lit', idx === step % nodes.length));
    }
  };

  applyStep(0);
  if (prefersReduced) return;

  let timer = null;
  const heroSection = document.querySelector('#hero');

  const start = () => {
    if (timer) return;
    timer = setInterval(() => {
      index += 1;
      applyStep(index);
    }, 1700);
  };

  const stop = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  if (heroSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) start();
        else stop();
      },
      { threshold: 0.1 }
    );
    observer.observe(heroSection);
  } else {
    start();
  }
}

function init3DTilt(prefersReduced) {
  if (prefersReduced || window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  let activeTarget = null;
  let pendingE = null;
  let rafId = null;
  let isScrolling = false;
  let scrollTimer = null;

  window.addEventListener(
    'scroll',
    () => {
      isScrolling = true;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        isScrolling = false;
      }, 120);
    },
    { passive: true }
  );

  function applyTilt() {
    rafId = null;
    if (!activeTarget || !pendingE || isScrolling || window.innerWidth <= 1024) return;
    const rect = activeTarget.getBoundingClientRect();
    const x = (pendingE.clientX - rect.left) / rect.width - 0.5;
    const y = (pendingE.clientY - rect.top) / rect.height - 0.5;
    const maxDeg = Number(activeTarget.getAttribute('data-tilt-max') || 4);
    const rx = (-y * maxDeg).toFixed(2);
    const ry = (x * maxDeg).toFixed(2);
    activeTarget.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener(
      'mousemove',
      (e) => {
        if (isScrolling) return;
        activeTarget = card;
        pendingE = e;
        if (!rafId) rafId = requestAnimationFrame(applyTilt);
      },
      { passive: true }
    );

    card.addEventListener('mouseleave', () => {
      if (activeTarget === card) {
        activeTarget = null;
        pendingE = null;
      }
      card.style.transform = '';
    });
  });
}

function initMagneticControls(prefersReduced) {
  if (prefersReduced || window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  document.querySelectorAll('.btn-magnetic').forEach((btn) => {
    btn.addEventListener(
      'mousemove',
      (e) => {
        if (window.innerWidth <= 1024) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      },
      { passive: true }
    );

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

function initLocalTime() {
  const timeElements = document.querySelectorAll('.delhi-live-clock');
  if (!timeElements.length) return;

  const update = () => {
    try {
      const formatter = new Intl.DateTimeFormat([], {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      const str = `${formatter.format(new Date())} IST`;
      timeElements.forEach((el) => {
        el.textContent = str;
      });
    } catch {
      timeElements.forEach((el) => {
        el.textContent = 'DELHI, IN';
      });
    }
  };

  update();
  setInterval(update, 1000);
}
