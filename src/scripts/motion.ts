// Aparición progresiva de elementos `.reveal` y enlace activo en la navegación.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px 30px 0px' },
  );
  document.documentElement.classList.add('motion-ready');
  document
    .querySelectorAll<HTMLElement>('.reveal')
    .forEach((element) => observer.observe(element));
}

if ('IntersectionObserver' in window) {
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav__link');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`)
            link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-15% 0px -60% 0px' },
  );
  document
    .querySelectorAll<HTMLElement>('section[id]')
    .forEach((section) => sectionObserver.observe(section));
}
