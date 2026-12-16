import { useEffect, type RefObject } from 'react';

/**
 * Fades `[data-fade]` elements up as they scroll into view.
 *
 * The hidden state is applied here, after hydration, and only to elements still
 * below the fold, so the prerendered HTML stays fully opaque for crawlers.
 */
export function useFadeUp(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.fade = 'in';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    root.querySelectorAll<HTMLElement>('[data-fade]').forEach((node) => {
      if (node.getBoundingClientRect().top < window.innerHeight) return;
      node.dataset.fade = 'out';
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, [ref]);
}
