'use client';

import { useEffect } from 'react';

/**
 * The root layout starts every page with <html class="is-loading"> (scroll locked) and only the
 * home page's Preloader removes it. Pages without the Preloader render this to unlock scrolling.
 */
export default function PageReady() {
  useEffect(() => {
    const unlock = () => {
      document.documentElement.classList.remove('is-loading');
      if (window.__lenis) window.__lenis.start();
    };
    unlock();
    const t = setTimeout(unlock, 600); // Lenis loads lazily; make sure it ends up running
    return () => clearTimeout(t);
  }, []);
  return null;
}
