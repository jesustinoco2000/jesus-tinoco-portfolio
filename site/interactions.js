/**
 * Progressive motion without scroll interception or an idle animation loop.
 * Native content remains visible before JS, with reduced motion, and on failure.
 */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 701px) and (pointer: fine)');
  const hero = document.querySelector('.hero');
  const artwork = document.querySelector('.hero-art');
  const statement = document.querySelector('.statement');
  const signal = document.querySelector('.signal-stages');
  const header = document.querySelector('.header');
  const revealed = new WeakSet();
  const animations = new Set();
  let observer;
  let lifecycle;
  let frame = 0;
  let heroVisible = true;
  let signalVisible = true;
  const clamp = (value) => Math.max(0, Math.min(1, value));

  function cancelAnimations() {
    animations.forEach((animation) => animation.cancel());
    animations.clear();
  }

  function resetMotion() {
    artwork?.style.removeProperty('--hero-shift');
    artwork?.style.removeProperty('--hero-rotate');
    signal?.style.removeProperty('--signal-progress');
    cancelAnimations();
  }

  // Read layout first, then write only transform variables. One frame per input.
  function renderScroll() {
    frame = 0;
    if (document.hidden) return;
    const heroRect =
      !reduced.matches && desktop.matches && heroVisible ? hero?.getBoundingClientRect() : null;
    const signalRect =
      !reduced.matches && signalVisible ? statement?.getBoundingClientRect() : null;
    const progress = heroRect ? clamp(-heroRect.top / Math.max(heroRect.height * 0.8, 1)) : 0;
    const signalProgress = signalRect
      ? clamp((innerHeight * 0.85 - signalRect.top) / Math.max(signalRect.height * 0.8, 1))
      : null;

    header?.classList.toggle('is-scrolled', window.scrollY > 24);
    if (heroRect && artwork) {
      artwork.style.setProperty('--hero-shift', `${(-18 * progress).toFixed(2)}px`);
      artwork.style.setProperty('--hero-rotate', `${(-1.4 * progress).toFixed(3)}deg`);
    }
    if (signalProgress !== null && signal) {
      signal.style.setProperty('--signal-progress', signalProgress.toFixed(3));
    }
  }

  function requestRender() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(renderScroll);
  }

  function reveal(element) {
    if (revealed.has(element)) return;
    revealed.add(element);
    if (reduced.matches || typeof element.animate !== 'function') return;
    const animation = element.animate(
      [
        { opacity: 0.7, transform: 'translateY(16px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' },
    );
    animations.add(animation);
    animation.finished.then(
      () => animations.delete(animation),
      () => animations.delete(animation),
    );
  }

  function onMotionChange() {
    if (reduced.matches) resetMotion();
    if (!desktop.matches) {
      artwork?.style.removeProperty('--hero-shift');
      artwork?.style.removeProperty('--hero-rotate');
    }
    requestRender();
  }

  function stop() {
    lifecycle?.abort();
    lifecycle = null;
    observer?.disconnect();
    observer = null;
    cancelAnimationFrame(frame);
    frame = 0;
    resetMotion();
  }

  function start() {
    if (lifecycle) return;
    lifecycle = new AbortController();
    const options = { signal: lifecycle.signal };
    window.addEventListener('scroll', requestRender, { ...options, passive: true });
    window.addEventListener('resize', requestRender, options);
    reduced.addEventListener('change', onMotionChange, options);
    desktop.addEventListener('change', onMotionChange, options);
    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden) {
          cancelAnimationFrame(frame);
          frame = 0;
          cancelAnimations();
        } else requestRender();
      },
      options,
    );
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === hero) heroVisible = entry.isIntersecting;
            if (entry.target === statement) signalVisible = entry.isIntersecting;
            if (entry.isIntersecting && entry.target.hasAttribute('data-reveal'))
              reveal(entry.target);
          }
          requestRender();
        },
        { threshold: 0 },
      );
      document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
      if (hero) observer.observe(hero);
      if (statement) observer.observe(statement);
    }
    requestRender();
  }

  // Hash navigation retains the visitor's section when switching language.
  const links = document.querySelectorAll('.languages a');
  const updateLanguageLinks = () =>
    links.forEach((link) => {
      const next = new URL(link.href);
      next.hash = window.location.hash;
      link.href = next.href;
    });
  window.addEventListener('hashchange', updateLanguageLinks);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', start);
  updateLanguageLinks();
  start();
})();
