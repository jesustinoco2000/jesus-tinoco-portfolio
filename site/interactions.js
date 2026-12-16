/** Progressive motion: content remains visible without JS or when motion is reduced. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            // Animate only on entry; never set persistent opacity:0 on content.
            entry.target.animate(
              [
                { opacity: 0.55, transform: 'translateY(22px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' },
            );
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
  }
  // Language switches retain the visitor's section rather than restarting the story.
  const links = document.querySelectorAll('.languages a');
  const updateLanguageLinks = () =>
    links.forEach((link) => {
      const next = new URL(link.href);
      next.hash = window.location.hash;
      link.href = next.href;
    });
  window.addEventListener('hashchange', updateLanguageLinks);
  updateLanguageLinks();
})();
