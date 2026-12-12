const header = document.querySelector<HTMLElement>('[data-header]');
const hero = document.querySelector<HTMLElement>('[data-hero]');
const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const desktop = window.matchMedia('(min-width: 64rem)');

if (header && hero) {
  let frame = 0;

  const update = () => {
    frame = 0;
    const { top, bottom } = hero.getBoundingClientRect();
    header.toggleAttribute('data-overlay', bottom > header.offsetHeight + 24);

    if (prefersMotion.matches && desktop.matches && bottom > 0) {
      const shift = Math.min(24, Math.max(0, -top) * 0.06);
      hero.style.setProperty('--hero-shift', `${shift}px`);
    } else {
      hero.style.removeProperty('--hero-shift');
    }
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  prefersMotion.addEventListener('change', schedule);
}

document.documentElement.classList.add('site-ready');

// Browsers with scroll-driven CSS handle reveals directly.
if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)') && 'IntersectionObserver' in window) {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-revealed');
      observer.unobserve(target);
    }
  }, { threshold: 0.16 });

  if (prefersMotion.matches) elements.forEach(element => observer.observe(element));
  prefersMotion.addEventListener('change', () => {
    observer.disconnect();
    if (prefersMotion.matches) elements.forEach(element => observer.observe(element));
  });
}

if (menu) {
  const summary = menu.querySelector('summary');

  menu.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) {
      menu.open = false;
      summary?.focus();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary?.focus();
    }
  });

  document.addEventListener('pointerdown', event => {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target)) {
      menu.open = false;
    }
  });

  window.matchMedia('(min-width: 54rem)').addEventListener('change', () => { menu.open = false; });
}
