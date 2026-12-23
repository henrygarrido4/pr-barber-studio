// Animate content once, on entry. Until then the static page is readable, including without JS.
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const arrive = (el: HTMLElement, order: number) => {
  if (reducedMotion.matches || el.matches('.arriving,:focus-within')) return;
  el.style.setProperty('--stagger', Math.min(order, 3) * 58 + 'ms');
  el.classList.add('arriving');
  // Keep the class through the last nested photo animation, then retire it.
  window.setTimeout(() => {
    el.classList.remove('arriving');
    el.style.removeProperty('--stagger');
  }, 1100);
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    const groups = new Map<Element, number>();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);
      // Skip deep links, history restoration and content already in the reader's line of sight.
      if (entry.boundingClientRect.top < innerHeight * .4) continue;
      const group = el.parentElement!;
      const order = groups.get(group) ?? 0;
      arrive(el, order);
      groups.set(group, order + 1);
    }
  }, { rootMargin: '0px 0px 6px' });
  const targets = '.reveal:not(.board,.cards,.visit), .plist tbody tr, .work, .faq details, .cta-band > :first-child, .visit > div';
  document.querySelectorAll(targets).forEach((el) => observer.observe(el));
}

// Restyle only the photos in view when a visitor picks a new filter.
export function revealSelection(grid: HTMLElement) {
  if (reducedMotion.matches) return;
  const photos = Array.from(grid.querySelectorAll<HTMLElement>('li:not([hidden]) .work'));
  const visible = photos.filter((photo) => {
    const rect = photo.getBoundingClientRect();
    return rect.top < innerHeight && rect.bottom > 0;
  });
  visible.forEach(arrive);
}
