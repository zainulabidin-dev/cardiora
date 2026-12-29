// Respect prefers-reduced-motion for JS-driven scrolling too (CSS covers the rest).
export function scrollBehavior(prefersReduced) {
  return prefersReduced ? 'auto' : 'smooth';
}

export function preferredScrollBehavior() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'auto';
  return scrollBehavior(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
