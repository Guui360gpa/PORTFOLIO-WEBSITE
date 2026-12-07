// In-page anchors + `content-visibility: auto`: sections above the target only
// have an estimated height until rendered, so a plain jump can land off target.
// Jump, then re-align for a few frames until the target settles. With smooth
// scrolling on, glide there first and re-align at the end.
import { getSmoothScroll } from './smooth-scroll';

function settle(target: HTMLElement, frames = 8) {
  let last = Number.NaN;
  const step = (left: number) => {
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    const top = target.getBoundingClientRect().top;
    if (left > 0 && Math.abs(top - last) > 1) {
      last = top;
      requestAnimationFrame(() => step(left - 1));
    }
  };
  step(frames);
}

// Glide with Lenis. The target is re-aimed every frame because sections on the
// way render as they come into view (content-visibility) and move it; a single
// fixed destination would end with a visible correction jump. Lerp mode makes
// re-aiming seamless. Any user input mid-glide hands control back to the user.
// (Lenis honours the section's scroll-margin-top, like scrollIntoView.)
const INPUTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

function go(target: HTMLElement) {
  const smooth = getSmoothScroll();
  if (!smooth) return settle(target);

  let raf = 0;
  const started = performance.now();
  const stop = () => {
    cancelAnimationFrame(raf);
    INPUTS.forEach((type) => window.removeEventListener(type, stop));
  };
  const finish = () => {
    stop();
    settle(target);
  };
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const chase = () => {
    // Whole pixels: a fractional destination never "arrives" and jitters by 1px.
    const y = Math.round(target.getBoundingClientRect().top + window.scrollY - margin);
    smooth.scrollTo(y, { lerp: 0.1, onComplete: finish });
    raf = performance.now() - started < 4000 ? requestAnimationFrame(chase) : 0;
  };
  // Registered after the current click has finished dispatching.
  requestAnimationFrame(() => INPUTS.forEach((type) => window.addEventListener(type, stop, { passive: true })));
  chase();
}

export function initAnchors() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.getAttribute('href')?.slice(1);
    if (!link || !id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    history.pushState(null, '', `#${id}`);
    go(target);
    // Move focus for keyboard and screen-reader users without scrolling again.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  const initial = location.hash.slice(1);
  const target = initial ? document.getElementById(decodeURIComponent(initial)) : null;
  if (target) requestAnimationFrame(() => settle(target));
}
