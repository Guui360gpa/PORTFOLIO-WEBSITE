// Smooth (inertial) wheel/trackpad scrolling with Lenis.
// Why a package: CSS `scroll-behavior` only affects programmatic jumps; easing
// the wheel itself needs input normalisation across mice and trackpads, which
// Lenis does in ~6.5 KB gzip (MIT), loaded only where it is used. It drives
// the native scroll position, so every `scroll` listener, IntersectionObserver
// and `position: fixed` element keeps working unchanged.
//
// Off for: prefers-reduced-motion, and touch-only devices (native touch
// momentum is already smooth). Keyboard scrolling stays native.
import type Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis: Lenis | null = null;

/** The active instance, or null when native scrolling is in use. */
export const getSmoothScroll = () => lenis;

export function initSmoothScroll() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const touchOnly = window.matchMedia('(hover: none) and (pointer: coarse)');

  let loading = false;
  const update = async () => {
    const wanted = !reduce.matches && !touchOnly.matches;
    if (wanted && !lenis && !loading) {
      // Phones and reduced-motion visitors never download the library.
      loading = true;
      const { default: LenisClass } = await import('lenis');
      loading = false;
      if (lenis || reduce.matches || touchOnly.matches) return;
      lenis = new LenisClass({
        autoRaf: true, // its own rAF loop, only while a scroll is animating
        lerp: 0.1, // glide: 10% of the remaining distance per frame
        wheelMultiplier: 1,
        syncTouch: false, // leave touch to the browser
        anchors: false, // in-page links are handled in anchors.ts
      });
    } else if (!wanted && lenis) {
      lenis.destroy();
      lenis = null;
    }
  };

  void update();
  reduce.addEventListener('change', () => void update());
  touchOnly.addEventListener('change', () => void update());
}
