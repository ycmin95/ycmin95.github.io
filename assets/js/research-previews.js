(() => {
  const section = document.getElementById('research-highlights');
  if (!section || !('IntersectionObserver' in window)) return;

  const videos = Array.from(section.querySelectorAll('.research-previews__item video[data-src]'));
  const toggle = section.querySelector('[data-toggle-previews]');
  if (!videos.length || !toggle) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const failed = new Set();
  let paused = false;
  let cursor = 0;
  let active = null;

  function update() {
    toggle.hidden = reducedMotion.matches || failed.size === videos.length;
    toggle.textContent = paused ? 'Play previews' : 'Pause previews';
    let next = null;
    if (!toggle.hidden && !paused && !document.hidden) {
      for (let offset = 0; offset < videos.length; offset++) {
        const index = (cursor + offset) % videos.length;
        if (visible.has(videos[index]) && !failed.has(videos[index])) {
          cursor = index;
          next = videos[index];
          break;
        }
      }
    }
    if (next === active) return;
    if (active) active.pause();
    active = next;
    if (!next) return;

    if (!next.hasAttribute('src')) next.src = next.dataset.src;
    next.play().catch(error => {
      if (next !== active || error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError') paused = true;
      else failed.add(next);
      update();
    });
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.5) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    update();
  }, { threshold: 0.5 });

  videos.forEach((video, index) => {
    const item = video.closest('.research-previews__item');
    video.addEventListener('playing', () => item.classList.toggle('is-playing', video === active && !video.paused));
    video.addEventListener('pause', () => item.classList.remove('is-playing'));
    video.addEventListener('ended', () => {
      item.classList.remove('is-playing');
      if (video !== active) return;
      active = null;
      cursor = (index + 1) % videos.length;
      update();
    });
    video.addEventListener('error', () => {
      failed.add(video);
      item.classList.remove('is-playing');
      update();
    });
    observer.observe(video);
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
  update();
})();
