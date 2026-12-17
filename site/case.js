/** Load the optional Drive player only after a deliberate visitor action. */
(() => {
  const button = document.querySelector('[data-load-video]');
  if (!button) return;
  button.addEventListener(
    'click',
    () => {
      const id = button.dataset.videoId;
      // The host is fixed; configuration cannot turn this into an arbitrary iframe.
      if (!/^[A-Za-z0-9_-]{10,100}$/.test(id ?? '')) return;
      const player = document.createElement('iframe');
      player.src = `https://drive.google.com/file/d/${id}/preview`;
      player.title = button.dataset.videoTitle;
      player.allow = 'fullscreen';
      player.allowFullscreen = true;
      player.referrerPolicy = 'no-referrer';
      button.replaceWith(player);
      const status = document.querySelector('#demo-status');
      if (status) status.textContent = button.dataset.videoReady;
      // Keyboard users continue inside the player after activating its control.
      player.tabIndex = 0;
      player.focus();
    },
    { once: true },
  );
  // Without JS, the template keeps the direct Drive link and hides this control.
  button.hidden = false;
})();
