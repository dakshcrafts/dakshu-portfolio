/**
 * Desktop Custom Cursor
 * Fine-pointer only; single idle-stopping rAF loop and cached target checks.
 */

export function initCursor() {
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || reducedMotion || window.innerWidth <= 1024) return;

  const cursorContainer = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.custom-cursor-dot');
  const ring = document.querySelector('.custom-cursor-ring');
  const textBadge = document.querySelector('.custom-cursor-text');
  if (!cursorContainer || !dot || !ring || !textBadge) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let rafId = null;
  let activeTarget = null;

  function tick() {
    ringX += (mouseX - ringX) * 0.24;
    ringY += (mouseY - ringY) * 0.24;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

    if (Math.abs(mouseX - ringX) > 0.25 || Math.abs(mouseY - ringY) > 0.25) {
      rafId = requestAnimationFrame(tick);
    } else {
      ringX = mouseX;
      ringY = mouseY;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      rafId = null;
    }
  }

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursorContainer.classList.contains('is-visible')) {
        cursorContainer.classList.add('is-visible');
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    cursorContainer.classList.remove('is-visible');
  });

  const interactiveSelector = 'a, button, input, textarea, select, [data-cursor]';

  document.addEventListener(
    'pointerover',
    (e) => {
      const target = e.target.closest(interactiveSelector);
      if (!target || target === activeTarget) return;
      activeTarget = target;
      document.body.classList.add('cursor-hover');
      const label = target.getAttribute('data-cursor');
      if (label) {
        document.body.classList.add('cursor-hover-solid');
        textBadge.textContent = label;
      } else {
        document.body.classList.remove('cursor-hover-solid');
        textBadge.textContent = '';
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      if (!activeTarget) return;
      const related = e.relatedTarget ? e.relatedTarget.closest?.(interactiveSelector) : null;
      if (related === activeTarget) return;
      activeTarget = null;
      document.body.classList.remove('cursor-hover', 'cursor-hover-solid');
      textBadge.textContent = '';
    },
    { passive: true }
  );
}
