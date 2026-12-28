// Animate only the outer blocks. The carousel, lights and hover effects run independently.
const groups = [
  ['.compare, .coverage-grid .map', 'focus'],
  ['.benefits, .filters, .other-model, .page-actions', 'lift'],
  ['#equipos .kicker, #equipment-title, .tiles .title, .split .title, .process .eyebrow, #steps-title', 'headline'],
  ['ps-equipment', 'focus'],
  ['.tile, .model, .service-detail', 'card'],
  ['.process li, .experience p', 'lift'],
  ['.foot > div', 'lift'],
  ['.coverage-grid > :not(.map), #contacto .container > div', 'lift'],
] as const;

const starts = {
  headline: { translate: '0 16px', clipPath: 'inset(0 0 65% 0)' },
  lift: { translate: '0 22px' },
  focus: { scale: '0.955', translate: '0 12px' },
  card: { translate: '0 26px', scale: '0.975', rotate: '0.7deg' },
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const seen = new Set<string>();
const running = new Set<Animation>();
let observer: IntersectionObserver | undefined;
let hasLoadedPage = false;

function stopEntrances() {
  observer?.disconnect();
  for (const animation of running) animation.cancel();
  running.clear();
}

function watchSections() {
  stopEntrances();
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const targets = new Map<Element, { key: string; effect: keyof typeof starts }>();
  observer = new IntersectionObserver((entries, current) => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const block = entry.target;
      current.unobserve(block);
      const { key, effect } = targets.get(block)!;
      seen.add(key);
      try { sessionStorage.setItem(key, '1'); } catch { /* In-memory history still works. */ }
      if (reduced.matches || block.matches(':focus-within')) continue;

      // Keep already visible text readable on initial load or a direct anchor visit.
      const inView = entry.intersectionRatio > .5;
      const start = inView && effect === 'headline' ? starts.lift : starts[effect];
      const animation = block.animate([
        { ...start, opacity: inView ? .55 : .08 },
        { opacity: 1, translate: '0 0', ...('clipPath' in start ? { clipPath: 'inset(0 0 -10% 0)' } : {}) },
      ], { duration: 660, delay, easing: 'cubic-bezier(.2,.78,.22,1)', fill: 'backwards' });
      running.add(animation);
      animation.onfinish = () => running.delete(animation);
      delay = Math.min(delay + 65, 260);
    }
  });

  for (const [selector, effect] of groups) {
    document.querySelectorAll(selector).forEach((block, index) => {
      const scope = block.closest('footer') ? 'footer' : location.pathname;
      const key = 'ps:seen:' + scope + ':' + selector + ':' + index;
      if (seen.has(key)) return;
      try { if (sessionStorage.getItem(key)) return; } catch { /* Storage may be disabled. */ }
      targets.set(block, { key, effect });
    });
  }
  for (const block of targets.keys()) observer.observe(block);
}

document.addEventListener('astro:before-swap', stopEntrances);
document.addEventListener('astro:page-load', () => {
  watchSections();
  // ClientRouter already fades the incoming page. Only the initial load needs its own fade.
  if (hasLoadedPage) return;
  hasLoadedPage = true;
  if (reduced.matches || !Element.prototype.animate) return;
  document.querySelectorAll('.pitch, .hero-printer, .catalog-banner > div, .intro').forEach(block => {
    if (block.getBoundingClientRect().top >= window.innerHeight) return;
    const animation = block.animate([{ opacity: .86 }, { opacity: 1 }], {
      duration: 300,
      easing: 'ease-out',
    });
    running.add(animation);
    animation.onfinish = () => running.delete(animation);
  });
});
reduced.addEventListener('change', watchSections);
