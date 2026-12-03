(() => {
  const article = document.querySelector('.research-post');
  if (!article) return;

  const dialog = document.querySelector('.research-lightbox');
  const smallScreen = matchMedia('(max-width: 600px)');
  const staticMode = matchMedia('print, (prefers-reduced-motion: reduce)');
  const videoSource = video => smallScreen.matches && video.dataset.mobileSrc
    ? video.dataset.mobileSrc : video.dataset.src;
  const refreshAnimations = [];

  article.querySelectorAll('.research-animation').forEach(media => {
    const video = media.querySelector('video');
    const toggle = media.closest('figure').querySelector('[data-animation-toggle]');
    let visible = false;
    let paused = false;

    function showStatic() {
      video.pause();
      video.classList.remove('has-frame');
      toggle.hidden = true;
      media.querySelectorAll('[data-animation-poster]').forEach(source => source.remove());
    }
    if (!('IntersectionObserver' in window) || !video.canPlayType('video/mp4')) {
      showStatic();
      return;
    }

    function updatePlayback() {
      const src = videoSource(video);
      toggle.hidden = staticMode.matches || !!video.error;
      toggle.textContent = paused ? 'Play animation' : 'Pause animation';
      if (!visible || paused || document.hidden || dialog?.open || staticMode.matches || video.error) {
        video.pause();
        return;
      }
      if (video.getAttribute('src') !== src) {
        video.classList.remove('has-frame');
        video.src = src;
      }
      video.play().catch(error => {
        if (error.name === 'NotAllowedError') {
          paused = true;
          toggle.textContent = 'Play animation';
        }
      });
    }

    video.addEventListener('playing', () => video.classList.add('has-frame'));
    video.addEventListener('error', showStatic);
    toggle.addEventListener('click', () => {
      paused = !paused;
      updatePlayback();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(media);
    refreshAnimations.push(updatePlayback);
  });

  const updateAnimations = () => refreshAnimations.forEach(update => update());
  smallScreen.addEventListener('change', updateAnimations);
  staticMode.addEventListener('change', updateAnimations);
  document.addEventListener('visibilitychange', updateAnimations);

  const mobileToc = article.querySelector('.research-post__mobile-toc');
  const links = [...article.querySelectorAll('[data-research-section]')];
  const sections = [...article.querySelectorAll('.research-post__content > section[id]')];
  let scrollPending = false;

  const updateSection = () => {
    const active = [...sections].reverse().find(section => section.getBoundingClientRect().top <= 150) || sections[0];
    links.forEach(link => {
      if (active && link.dataset.researchSection === active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollPending = false;
  };

  // Use the section's scroll margin instead of the theme's fixed 20px offset.
  article.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const hash = link.getAttribute('href');
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    mobileToc.open = false;
    if (location.hash !== hash) history.pushState(null, '', hash);
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
    updateSection();
  }, true);
  window.addEventListener('scroll', () => {
    if (!scrollPending) {
      scrollPending = true;
      requestAnimationFrame(updateSection);
    }
  }, { passive: true });
  window.addEventListener('resize', updateSection);
  updateSection();

  article.querySelectorAll('[data-research-path]').forEach(path => {
    const tabs = [...path.querySelectorAll('[role="tab"]')];
    const panels = [...path.querySelectorAll('[role="tabpanel"]')];
    if (!tabs.length) return;
    const status = path.querySelector('[data-research-path-status]');
    const axisScroll = path.querySelector('.research-path__scroll');
    let activeIndex = 0;
    let rotationTimer = null;

    const pauseRotation = () => {
      window.clearInterval(rotationTimer);
      rotationTimer = null;
      if (status) status.textContent = 'Automatic rotation is paused. Select a study to explore.';
    };

    const selectTab = selected => {
      activeIndex = tabs.indexOf(selected);
      tabs.forEach(tab => {
        const active = tab === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => {
        panel.hidden = panel.id !== selected.getAttribute('aria-controls');
      });
      if (axisScroll && axisScroll.scrollWidth > axisScroll.clientWidth) {
        axisScroll.scrollLeft = selected.offsetLeft - (axisScroll.clientWidth - selected.offsetWidth) / 2;
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        pauseRotation();
        selectTab(tab);
      });
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        pauseRotation();
        selectTab(tabs[next]);
        tabs[next].focus();
      });
    });

    selectTab(tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
    rotationTimer = window.setInterval(() => {
      if (!document.hidden) selectTab(tabs[(activeIndex + 1) % tabs.length]);
    }, 5000);
    if (status) status.textContent = 'Select a study to pause the 5-second rotation.';
    path.addEventListener('pointerdown', pauseRotation, { once: true });
    path.addEventListener('focusin', pauseRotation, { once: true });
  });

  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('img');
  const player = dialog.querySelector('video');
  const sourceLink = dialog.querySelector('[data-figure-pdf]');
  const playback = dialog.querySelector('.research-lightbox__playback');
  const playButton = playback.querySelector('button');
  const seek = playback.querySelector('input');
  const clock = playback.querySelector('[data-video-time]');
  let openedFigure = null;
  const canvas = dialog.querySelector('.research-lightbox__canvas');
  const zoom = dialog.querySelector('[data-figure-zoom]');
  let previousOverflow = '';

  const setZoom = enabled => {
    dialog.classList.toggle('is-zoomed', enabled);
    zoom.setAttribute('aria-pressed', String(enabled));
    zoom.textContent = enabled ? (player.hidden ? 'Fit image' : 'Fit video') : 'Zoom in';
    canvas.scrollTo(0, 0);
  };

  const timeLabel = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

  function updateControls() {
    const duration = Number.isFinite(player.duration) ? player.duration : 0;
    playButton.disabled = !duration;
    seek.disabled = !duration;
    playButton.textContent = player.paused ? 'Play' : 'Pause';
    seek.max = duration;
    seek.value = player.currentTime;
    clock.textContent = timeLabel(player.currentTime) + ' / ' + timeLabel(duration);
    seek.setAttribute('aria-valuetext', clock.textContent);
  }
  ['timeupdate', 'durationchange', 'play', 'pause'].forEach(event => player.addEventListener(event, updateControls));
  playButton.addEventListener('click', () => {
    if (player.paused) player.play().catch(updateControls);
    else player.pause();
  });
  seek.addEventListener('input', () => { player.currentTime = seek.valueAsNumber; });

  function displayFigure(figure, link, time = 0, playing = false) {
    const original = figure.querySelector('img');
    const inline = figure.querySelector('.research-animation video');
    const mobileStill = figure.querySelector('[data-mobile-still]');
    const still = mobileStill && smallScreen.matches ? mobileStill.srcset : original.src;
    const animate = inline && !staticMode.matches && !inline.error && player.canPlayType('video/mp4');
    const alt = link.dataset.figureAlt || original.alt;
    player.onloadedmetadata = null;
    player.onerror = null;
    player.pause();
    playback.hidden = !animate;
    player.hidden = !animate;
    image.hidden = !!animate;

    if (animate) {
      const src = videoSource(inline);
      player.setAttribute('aria-label', alt);
      player.poster = original.currentSrc || still;
      player.onerror = () => {
        playback.hidden = true;
        player.hidden = true;
        image.hidden = false;
        image.src = still;
        image.alt = alt;
        sourceLink.href = still;
        sourceLink.textContent = 'Open static figure';
      };
      player.onloadedmetadata = () => {
        player.currentTime = Math.min(time, player.duration);
        updateControls();
        if (playing && !document.hidden) player.play().catch(updateControls);
      };
      player.src = src;
      updateControls();
      sourceLink.href = link.pathname.endsWith('.mp4') ? src : still;
    } else if (inline) {
      image.src = still;
      sourceLink.href = still;
    } else {
      const zoomSource = [...figure.querySelectorAll('picture source[data-zoom-src]')]
        .find(source => !source.media || matchMedia(source.media).matches);
      image.src = link.hasAttribute('data-figure-file') ? link.href
        : zoomSource?.dataset.zoomSrc || original.dataset.zoomSrc || original.currentSrc || original.src;
      sourceLink.href = link.href;
    }
    image.alt = alt;
    sourceLink.textContent = inline && !animate ? 'Open static figure' : figure.dataset.figureSourceLabel || 'Original PDF';
  }

  article.addEventListener('click', event => {
    const link = event.target.closest('[data-figure-open]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const figure = link.closest('figure');
    event.preventDefault();
    // Handle research figures before the theme's image lightbox.
    event.stopPropagation();
    openedFigure = { figure, link };
    dialog.querySelector('#research-lightbox-title').textContent = figure.dataset.figureTitle || 'Paper figure';
    setZoom(false);
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const inline = figure.querySelector('.research-animation video');
    displayFigure(figure, link, inline?.currentTime, inline && !inline.paused);
    dialog.showModal();
    updateAnimations();
  }, true);
  function refreshOpenFigure() {
    if (dialog.open && openedFigure) {
      displayFigure(openedFigure.figure, openedFigure.link, player.currentTime, !player.paused);
    }
  }
  smallScreen.addEventListener('change', refreshOpenFigure);
  staticMode.addEventListener('change', refreshOpenFigure);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) player.pause();
  });
  zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') !== 'true'));
  dialog.querySelector('[data-figure-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    openedFigure = null;
    player.onloadedmetadata = null;
    player.onerror = null;
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    player.load();
    player.hidden = true;
    document.documentElement.style.overflow = previousOverflow;
    setZoom(false);
    updateAnimations();
  });
})();
