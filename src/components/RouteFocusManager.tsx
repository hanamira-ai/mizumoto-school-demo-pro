import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const MAX_FOCUS_ATTEMPTS = 20;

export function RouteFocusManager() {
  const { pathname } = useLocation();
  const isInitialRender = useRef(true);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    let cancelled = false;
    let frameId = 0;
    let attempts = 0;

    const focusHeading = () => {
      if (cancelled) {
        return;
      }
      const heading = document.querySelector('main h1');
      if (heading instanceof HTMLElement) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1');
        }
        heading.focus({ preventScroll: true });
        return;
      }
      attempts += 1;
      if (attempts < MAX_FOCUS_ATTEMPTS) {
        frameId = window.requestAnimationFrame(focusHeading);
      }
    };

    frameId = window.requestAnimationFrame(focusHeading);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
    };
  }, [pathname]);

  return null;
}
