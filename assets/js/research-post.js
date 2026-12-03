(() => {
  const article = document.querySelector('.research-post');
  if (!article) return;

  // Hold the opening frame until the reader scrolls the figure into view.
  article.querySelectorAll('picture[data-play-when-visible]').forEach(picture => {
    const start = () => picture.querySelectorAll('[data-opening-frame]').forEach(source => source.remove());
    if (!('IntersectionObserver' in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      start();
    }, { rootMargin: '0px 0px -80px 0px' });
    observer.observe(picture.querySelector('img'));
  });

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

  const dialog = document.querySelector('.research-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('img');
  const canvas = dialog.querySelector('.research-lightbox__canvas');
  const zoom = dialog.querySelector('[data-figure-zoom]');
  let previousOverflow = '';

  const setZoom = enabled => {
    dialog.classList.toggle('is-zoomed', enabled);
    zoom.setAttribute('aria-pressed', String(enabled));
    zoom.textContent = enabled ? 'Fit image' : 'Zoom in';
    canvas.scrollTo(0, 0);
  };

  article.addEventListener('click', event => {
    const link = event.target.closest('[data-figure-open]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const figure = link.closest('figure');
    const original = figure.querySelector('img');
    event.preventDefault();
    // Handle research figures before the theme's image lightbox.
    event.stopPropagation();
    image.src = link.hasAttribute('data-figure-file') ? link.href : (original.currentSrc || original.src);
    image.alt = link.dataset.figureAlt || original.alt;
    dialog.querySelector('#research-lightbox-title').textContent = figure.dataset.figureTitle || 'Paper figure';
    dialog.querySelector('[data-figure-pdf]').href = link.href;
    dialog.querySelector('[data-figure-pdf]').textContent = figure.dataset.figureSourceLabel || 'Original PDF';
    setZoom(false);
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
  }, true);
  zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') !== 'true'));
  dialog.querySelector('[data-figure-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = previousOverflow;
    setZoom(false);
  });
})();
