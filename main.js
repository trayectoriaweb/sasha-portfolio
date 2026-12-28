// ─── DATA DE PROYECTOS ──────────────────────────────────────
const REPO_RAW = 'https://media.githubusercontent.com/media/trayectoriaweb/sasha-portfolio/main';

const projects = [
  {
    id: 'social',
    title: 'SOCIAL & CONTENT',
    tag: 'Contenido para redes sociales',
    description: 'Creo y edito videos pensados para redes sociales, adaptando el formato, el ritmo y el lenguaje a cada plataforma y a la identidad de tu marca.',
    videos: [
      { file: 'instagram_videos/REEL DULCE DE LECHE.mp4', orientation: 'vertical', title: 'Dulce de Leche — Reel' },
      { file: 'instagram_videos/DDfgYkTPG0Y.mp4', orientation: 'vertical', title: 'Social Content 01', workId: 'social-content-01' },
      { file: 'instagram_videos/DDxjW7YP2OA.mp4', orientation: 'vertical', title: 'Social Content 02' },
      { file: 'instagram_videos/DD72ewYP0lr.mp4', orientation: 'vertical', title: 'Social Content 03' },
      { file: 'media/habitus-furniture/the-art-of-craftsmanship.mp4', orientation: 'vertical', title: 'The Art of Craftsmanship', credit: 'HABITUS Furniture · producción Ohana' },
      { file: 'media/habitus-furniture/oasis-at-home.mp4', orientation: 'vertical', title: 'Oasis At Home', credit: 'HABITUS Furniture · producción Ohana' },
      { file: 'media/habitus-furniture/design-meets-functionality.mp4', orientation: 'vertical', title: 'Design Meets Functionality', credit: 'HABITUS Furniture · producción Ohana' },
      { file: 'media/habitus-furniture/a-statement-piece.mp4', orientation: 'vertical', title: 'A Statement Piece', credit: 'HABITUS Furniture · producción Ohana' },
      { file: 'media/habitus-furniture/habitus-maria.mp4', orientation: 'vertical', title: 'Habitus Maria', credit: 'HABITUS Furniture · producción Ohana' },
      { file: 'cofitness_video/COFITNESS_REEL 1.mp4', orientation: 'vertical', title: 'Cofitness — Reel 01', workId: 'social-cofitness-01' },
      { file: 'cofitness_video/COFITNESS_REEL 2.mp4', orientation: 'vertical', title: 'Cofitness — Reel 02', workId: 'social-cofitness-02' },
      { file: 'cofitness_video/COFITNESS_REEL 4.mp4', orientation: 'vertical', title: 'Cofitness — Reel 04' },
      { file: 'cofitness_video/COFITNESS_REEL 5.mp4', orientation: 'vertical', title: 'Cofitness — Reel 05' },
      { file: 'cofitness_video/COFITNESS_REEL 6.mp4', orientation: 'vertical', title: 'Cofitness — Reel 06' },
      { file: 'cofitness_video/COFITNESS_REEL 7.mp4', orientation: 'vertical', title: 'Cofitness — Reel 07' },
      { file: 'cofitness_video/COFITNESS_REEL 8.mp4', orientation: 'vertical', title: 'Cofitness — Reel 08' },
      { file: 'cofitness_video/COFITNESS_REEL 9.mp4', orientation: 'vertical', title: 'Cofitness — Reel 09' },
    ]
  },
  {
    id: 'patagonia',
    title: 'LYRIC VIDEOS',
    tag: 'Música e identidad visual',
    description: 'Diseño lyric videos que acompañan tus canciones y les dan una identidad visual propia, desde la idea inicial hasta la edición final.',
    videos: [
      {
        youtubeId: 'SvvCewSqBlk',
        title: 'DULCE DE LECHE — Lyric Video',
        orientation: 'horizontal',
        workId: 'patagonia-lyric-dulce'
      },
      {
        youtubeId: 'M2xwEUojB7M',
        title: 'GIRA NACIONAL — Videoclip',
        orientation: 'horizontal',
        workId: 'patagonia-lyric-gira'
      }
    ]
  },
  {
    id: 'videocasos',
    title: 'PUBLICIDAD',
    tag: 'Videocasos e ideas publicitarias',
    description: 'Desarrollo videocasos e ideas publicitarias simples y claras para comunicar productos, servicios o conceptos de forma atractiva.',
    videos: [
      { file: 'videocasos publicitarios/PullVid.com - Modo Redirexionar - TaDa.mp4', orientation: 'horizontal', title: 'Modo Redirexionar — TaDa', workId: 'videocasos-tada' },
      { file: 'videocasos publicitarios/Incidentes graciosos - CHOQUE - Sasha Goy y Mara Barbiani.mp4', orientation: 'horizontal', title: 'Incidentes Graciosos — Choque', workId: 'videocasos-galeno-choque' },
      { file: 'videocasos publicitarios/Incidentes graciosos - Incendio - Sasha Goy y Mara Barbiani.mp4', orientation: 'horizontal', title: 'Incidentes Graciosos — Incendio', workId: 'videocasos-galeno-incendio' },
      { file: 'videocasos publicitarios/Incidentes graciosos - ROBO - Sasha Goy y Mara Barbiani.mp4', orientation: 'horizontal', title: 'Incidentes Graciosos — Robo' },
      { file: 'media/ko-cami-v4.mp4', orientation: 'horizontal', title: 'Coloplast', workId: 'videocasos-coloplast' },
    ]
  },
  {
    id: 'casamiento',
    title: 'AI PROJECTS',
    tag: 'Producción audiovisual con IA',
    description: 'Transformo tu guion o idea en una pieza audiovisual creada con inteligencia artificial. Aporto una mirada creativa, genero los clips y los edito a medida.',
    videos: [
      { file: 'IA video para casamiento/video casamiento.mp4', orientation: 'horizontal', title: 'AI Wedding Conceptual Film', workId: 'ai-wedding-film' },
      { file: 'instagram_videos/REEL DULCE DE LECHE.mp4', orientation: 'vertical', title: 'Dulce de Leche — Reel', workId: 'ai-dulce-reel' },
      {
        youtubeId: 'SvvCewSqBlk',
        title: 'DULCE DE LECHE — Lyric Video',
        orientation: 'horizontal'
      },
      {
        youtubeId: 'M2xwEUojB7M',
        title: 'GIRA NACIONAL — Videoclip',
        orientation: 'horizontal'
      }
    ]
  }
];
projects.sort((a, b) => {
  const order = ['social', 'casamiento', 'patagonia', 'videocasos'];
  return order.indexOf(a.id) - order.indexOf(b.id);
});

const DEFAULT_VIDEO_VOLUME = 0.6;
let volumeControlId = 0;
let youtubeApiPromise = null;

function loadYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      resolve(window.YT);
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => reject(new Error('No se pudo cargar el reproductor de YouTube.'));
    document.head.appendChild(script);
  });

  return youtubeApiPromise;
}

function mountYouTubePlayer(mount, videoId, onReady, title = 'YouTube video') {
  return loadYouTubeAPI().then((YT) => {
    if (!mount?.isConnected) return null;
    return new YT.Player(mount, {
      width: '100%',
      height: '100%',
      videoId,
      playerVars: {
        autoplay: 1,
        controls: 1,
        enablejsapi: 1,
        modestbranding: 1,
        mute: 1,
        origin: location.origin,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: (event) => {
          event.target.setVolume(Math.round(DEFAULT_VIDEO_VOLUME * 100));
          event.target.getIframe().className = mount.className;
          event.target.getIframe().title = title;
          onReady?.(event.target);
        }
      }
    });
  }).catch(() => {
    if (!mount?.isConnected) return null;
    const iframe = document.createElement('iframe');
    iframe.className = mount.className;
    iframe.title = title;
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&mute=1&playsinline=1&rel=0`;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    mount.replaceWith(iframe);
    return null;
  });
}

function createVolumeControl(adapter) {
  const control = document.createElement('div');
  control.className = 'video-item__volume-control';

  const button = document.createElement('button');
  button.className = 'video-item__control video-item__volume is-muted';
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path class="volume-mark" d="M15.5 8.5a5 5 0 0 1 0 7"/><path class="volume-mark" d="M18.5 5.5a9 9 0 0 1 0 13"/><path class="muted-slash" d="m16 9 5 6m0-6-5 6"/></svg>';

  const slider = document.createElement('input');
  slider.className = 'video-item__volume-slider';
  slider.id = `video-volume-slider-${++volumeControlId}`;
  slider.type = 'range';
  slider.min = '0';
  slider.max = '100';
  slider.step = '1';
  slider.value = String(Math.round(DEFAULT_VIDEO_VOLUME * 100));
  slider.setAttribute('aria-label', 'Volumen del video');
  slider.setAttribute('aria-hidden', 'true');
  slider.tabIndex = -1;
  button.setAttribute('aria-controls', slider.id);
  button.setAttribute('aria-expanded', 'false');

  let hideTimer = 0;
  const setSliderVisible = (visible) => {
    control.classList.toggle('is-volume-open', visible);
    button.setAttribute('aria-expanded', String(visible));
    slider.setAttribute('aria-hidden', String(!visible));
    slider.tabIndex = visible ? 0 : -1;
  };
  const hideSliderSoon = () => {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => setSliderVisible(false), 2600);
  };

  const refresh = () => {
    const muted = adapter.getMuted();
    const volumePercent = Math.round(adapter.getVolume() * 100);
    slider.value = String(volumePercent);
    slider.setAttribute('aria-valuetext', `${volumePercent}%`);
    slider.title = `Volumen ${volumePercent}%`;
    button.classList.toggle('is-muted', muted);
    button.setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar video');
    button.setAttribute('aria-pressed', String(!muted));
  };

  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    adapter.prepare?.();
    let volume = adapter.getVolume();
    const muted = adapter.getMuted();
    if (muted && volume <= 0) {
      volume = DEFAULT_VIDEO_VOLUME;
      adapter.setVolume(volume);
    }
    adapter.setMuted(!muted);
    adapter.onPlay?.();
    setSliderVisible(true);
    hideSliderSoon();
    refresh();
  });

  slider.addEventListener('pointerdown', (event) => {
    event.stopPropagation();
    window.clearTimeout(hideTimer);
  });
  slider.addEventListener('pointerup', hideSliderSoon);
  slider.addEventListener('pointercancel', hideSliderSoon);
  slider.addEventListener('click', (event) => event.stopPropagation());
  slider.addEventListener('input', (event) => {
    event.stopPropagation();
    adapter.prepare?.();
    const volume = Number(slider.value) / 100;
    adapter.setVolume(volume);
    adapter.setMuted(volume === 0);
    adapter.onPlay?.();
    setSliderVisible(true);
    hideSliderSoon();
    refresh();
  });

  control.append(button, slider);
  refresh();
  return {
    element: control,
    refresh,
    reset({ volume = DEFAULT_VIDEO_VOLUME, muted = true } = {}) {
      adapter.setVolume(volume);
      adapter.setMuted(muted);
      refresh();
    }
  };
}

function createYouTubeVolumeControl(preparePlayback) {
  let player = null;
  let volume = DEFAULT_VIDEO_VOLUME;
  let muted = true;

  const control = createVolumeControl({
    getMuted: () => muted,
    getVolume: () => volume,
    setMuted: (nextMuted) => {
      muted = nextMuted;
      if (player) nextMuted ? player.mute() : player.unMute();
    },
    setVolume: (nextVolume) => {
      volume = nextVolume;
      player?.setVolume(Math.round(nextVolume * 100));
    },
    prepare: preparePlayback,
    onPlay: () => player?.playVideo()
  });

  return {
    ...control,
    setPlayer(nextPlayer) {
      player = nextPlayer;
      player.setVolume(Math.round(volume * 100));
      if (muted) player.mute();
      else player.unMute();
      player.playVideo();
    },
    reset() {
      player = null;
      volume = DEFAULT_VIDEO_VOLUME;
      muted = true;
      control.refresh();
    }
  };
}

// ─── RENDER DE PROYECTOS ───────────────────────────────────
function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;
  container.innerHTML = '';

  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:';

  projects.forEach((proj) => {
    const sec = document.createElement('div');
    sec.className = 'project-section';
    sec.dataset.category = proj.id;

    sec.innerHTML = `
      <div class="project__header">
        <h3 class="project__label">${proj.title}</h3>
        <span class="project__tag">${proj.tag}</span>
      </div>
      <p class="project__intro">${proj.description}</p>
      <div class="video-grid"></div>
    `;

    const grid = sec.querySelector('.video-grid');

    proj.videos.forEach((videoData) => {
      const item = document.createElement('div');
      item.className = 'video-item';
      if (videoData.workId) item.dataset.workId = videoData.workId;
      const orientation = videoData.orientation || 'vertical';
      item.classList.add(`video-item--${orientation}`);

      if (videoData.youtubeId) {
        item.classList.add('video-item--youtube');
        item.tabIndex = 0;
        item.setAttribute('aria-label', `${videoData.title}. Reproducción automática silenciada; activa el sonido o expándelo con los controles.`);
        const thumb = document.createElement('img');
        thumb.className = 'video-thumb';
        thumb.src = `https://img.youtube.com/vi/${videoData.youtubeId}/maxresdefault.jpg`;
        thumb.alt = videoData.title;
        thumb.loading = 'lazy';
        thumb.onerror = () => {
          thumb.src = `https://img.youtube.com/vi/${videoData.youtubeId}/hqdefault.jpg`;
        };

        const overlay = document.createElement('div');
        overlay.className = 'video-item__overlay';
        overlay.innerHTML = '<div class="play-icon"></div>';

        let playInline = () => {};
        const volumeControl = createYouTubeVolumeControl(() => playInline());
        const expandButton = createExpandButton(() => openYouTubeModal(videoData.youtubeId, videoData.title, proj.title));
        const controls = document.createElement('div');
        controls.className = 'video-item__controls';
        controls.append(volumeControl.element, expandButton);
        item.append(thumb, overlay, controls);

        playInline = () => {
          if (item.classList.contains('is-playing')) return;
          const mount = document.createElement('div');
          mount.className = 'video-item__youtube-player';
          thumb.remove();
          item.insertBefore(mount, overlay);
          item.classList.add('is-playing');
          mountYouTubePlayer(mount, videoData.youtubeId, (player) => volumeControl.setPlayer(player), videoData.title);
        };

        item.addEventListener('click', (event) => {
          if (event.target.closest('.video-item__controls')) return;
          playInline();
        });
        item.addEventListener('keydown', (event) => {
          if (event.target !== item || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          playInline();
        });
      } else {
        // HTML5 local/hosted video card
        const file = videoData.file;
        const video = document.createElement('video');
        video.muted = true;
        video.volume = DEFAULT_VIDEO_VOLUME;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute('webkit-playsinline', 'true');
        video.preload = 'none';

        const encodedPath = file.split('/').map(part => encodeURIComponent(part)).join('/');
        const relativeUrl = encodedPath;
        const fallbackUrl = `${REPO_RAW}/${encodedPath}`;

        video.dataset.localSrc = relativeUrl;
        video.dataset.fallbackSrc = fallbackUrl;

        // Fallback to raw media storage if relative fetch encounters issues
        video.addEventListener('error', () => {
          if (video.currentSrc !== video.dataset.fallbackSrc && !isLocal) {
            video.src = video.dataset.fallbackSrc;
            video.load();
          }
        });

        const expandButton = createExpandButton(() => {
          const videoOrientation = video.videoHeight > video.videoWidth ? 'vertical' : 'horizontal';
          openVideoModal(video.currentSrc || video.src, file, proj.title, videoOrientation, videoData.title, video);
        });
        expandButton.hidden = true;

        // Preserve the real source ratio and make every category video expandable.
        video.addEventListener('loadedmetadata', () => {
          if (video.videoHeight && video.videoWidth) {
            const isVert = video.videoHeight > video.videoWidth;
            item.classList.remove('video-item--vertical', 'video-item--horizontal');
            item.classList.add(isVert ? 'video-item--vertical' : 'video-item--horizontal');
            item.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
            item.classList.add('video-item--expandable');
            expandButton.hidden = false;
          }
        });

        const overlay = document.createElement('div');
        overlay.className = 'video-item__overlay';
        overlay.innerHTML = '<div class="play-icon"></div>';

        item.appendChild(video);
        item.appendChild(overlay);
        const controls = document.createElement('div');
        controls.className = 'video-item__controls';

        const volumeControl = createVolumeControl({
          getMuted: () => video.muted,
          getVolume: () => video.volume,
          setMuted: (muted) => {
            video.muted = muted;
            item.classList.toggle('is-muted', muted);
          },
          setVolume: (volume) => { video.volume = volume; },
          prepare: () => loadInlineVideo(video),
          onPlay: () => { if (video.paused) video.play().catch(() => {}); }
        });
        controls.append(volumeControl.element, expandButton);
        item.appendChild(controls);

        video.addEventListener('playing', () => item.classList.remove('is-paused'));
        video.addEventListener('pause', () => item.classList.add('is-paused'));

        item.addEventListener('click', (event) => {
          if (event.target.closest('.video-item__controls')) return;
          loadInlineVideo(video);
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        });
        item.addEventListener('keydown', (event) => {
          if (event.target !== item || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          loadInlineVideo(video);
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        });
        item.tabIndex = 0;
        const creditLabel = videoData.credit ? ` — ${videoData.credit}` : '';
        item.setAttribute('aria-label', `${videoData.title || file}${creditLabel}. Se reproduce automáticamente; toca para pausar o reproducir, usa el control de volumen o expándelo.`);
        item.classList.add('is-paused', 'is-muted');
      }

      if (videoData.credit) {
        const caption = document.createElement('div');
        caption.className = 'video-item__caption';
        const captionTitle = document.createElement('span');
        captionTitle.className = 'video-item__caption-title';
        captionTitle.textContent = videoData.title;
        const captionCredit = document.createElement('span');
        captionCredit.className = 'video-item__caption-credit';
        captionCredit.textContent = videoData.credit;
        caption.append(captionTitle, captionCredit);
        item.appendChild(caption);
      }

      grid.appendChild(item);
    });

    container.appendChild(sec);
  });
}

function createExpandButton(onExpand) {
  const button = document.createElement('button');
  button.className = 'video-item__control video-item__expand';
  button.type = 'button';
  button.setAttribute('aria-label', 'Expandir video');
  button.title = 'Ver en grande';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4H4v4m0-4 6 6m6 10h4v-4m0 4-6-6M20 8V4h-4m4 0-6 6M4 16v4h4m-4 0 6-6"/></svg>';
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    onExpand();
  });
  return button;
}

function loadInlineVideo(video) {
  if (!video.dataset.inlineLoaded) {
    video.src = video.dataset.localSrc;
    video.dataset.inlineLoaded = 'true';
    video.load();
  }
}

// ─── FILTROS DE PROYECTOS ──────────────────────────────────
function setFilter(filter) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });

  const sections = document.querySelectorAll('.project-section');
  sections.forEach(sec => {
    if (filter === 'all' || sec.dataset.category === filter) {
      sec.classList.remove('hidden');
    } else {
      sec.classList.add('hidden');
    }
  });
}

function initShowcaseCarousel() {
  const strip = document.querySelector('.showcase-strip');
  const track = strip?.querySelector('.showcase-track');
  if (!strip || !track || strip.dataset.carouselInitialized === 'true') return;

  const originalCards = Array.from(track.children);
  if (!originalCards.length) return;

  const clonedCards = originalCards.map((card) => {
    const clone = card.cloneNode(true);
    clone.dataset.carouselClone = 'true';
    clone.setAttribute('aria-hidden', 'true');
    clone.tabIndex = -1;
    track.appendChild(clone);
    return clone;
  });

  strip.dataset.carouselInitialized = 'true';

  let resumeTimer = 0;
  let pointerDrag = null;
  let suppressClickUntil = 0;

  const pauseAutoScroll = () => {
    track.classList.add('is-paused');
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(() => track.classList.remove('is-paused'), 7000);
  };

  const setLoopMetrics = () => {
    const loopDistance = clonedCards[0].offsetLeft - originalCards[0].offsetLeft;
    if (loopDistance <= 0) return;
    track.style.setProperty('--showcase-loop-shift', `-${loopDistance}px`);
    track.style.setProperty('--showcase-loop-duration', `${Math.max(54, loopDistance / 20)}s`);
  };

  setLoopMetrics();
  window.addEventListener('load', setLoopMetrics, { once: true });
  window.addEventListener('resize', setLoopMetrics);

  strip.addEventListener('pointerdown', (event) => {
    pauseAutoScroll();
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    pointerDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: strip.scrollLeft,
      moved: false
    };
    strip.setPointerCapture(event.pointerId);
  });

  strip.addEventListener('pointermove', (event) => {
    if (!pointerDrag || pointerDrag.pointerId !== event.pointerId) return;
    const distance = event.clientX - pointerDrag.startX;
    if (Math.abs(distance) > 5) pointerDrag.moved = true;
    if (pointerDrag.moved) strip.scrollLeft = pointerDrag.startScrollLeft - distance;
  });

  const endPointerDrag = (event) => {
    if (!pointerDrag || pointerDrag.pointerId !== event.pointerId) return;
    if (pointerDrag.moved) suppressClickUntil = Date.now() + 350;
    pointerDrag = null;
    strip.classList.remove('is-dragging');
  };

  strip.addEventListener('pointerup', endPointerDrag);
  strip.addEventListener('pointercancel', endPointerDrag);
  strip.addEventListener('pointermove', () => {
    if (pointerDrag?.moved) strip.classList.add('is-dragging');
  });
  strip.addEventListener('click', (event) => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  strip.addEventListener('touchstart', pauseAutoScroll, { passive: true });
  strip.addEventListener('wheel', pauseAutoScroll, { passive: true });
  strip.addEventListener('focusin', pauseAutoScroll);
}

function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
    });
  });

  // Showcase cards filter to the right section, then scroll to that exact video.
  const showcaseCards = document.querySelectorAll('.showcase-card');
  showcaseCards.forEach(card => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      const filterTarget = card.dataset.filterTarget;
      const workTarget = card.dataset.workTarget;
      if (filterTarget) setFilter(filterTarget);

      if (workTarget) {
        const workItem = Array.from(document.querySelectorAll('.video-item'))
          .find(item => item.dataset.workId === workTarget);
        window.requestAnimationFrame(() => {
          (workItem || document.getElementById('work'))?.scrollIntoView({
            behavior: 'smooth',
            block: workItem ? 'center' : 'start'
          });
        });
      }
    });
  });
}

// ─── LAZY LOAD + AUTOPLAY EN VIEWPORT ──────────────────────
function initVideoObserver() {
  const items = document.querySelectorAll('.video-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target.querySelector('video');
      if (!video) return;

      if (entry.isIntersecting) {
        loadInlineVideo(video);
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.15, rootMargin: '200px' });

  items.forEach(item => {
    observer.observe(item);

    // Hover preview on desktop
    item.addEventListener('mouseenter', () => {
      const video = item.querySelector('video');
      if (video) {
        loadInlineVideo(video);
        video.play().catch(() => {});
      }
    });

    item.addEventListener('mouseleave', () => {
      const video = item.querySelector('video');
      if (video && !isInViewport(item)) {
        video.pause();
      }
    });
  });
}

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

// ─── VIDEO LIGHTBOX MODAL CONTROLLER ──────────────────────
const modal = document.getElementById('video-modal');
const modalPlayer = document.getElementById('modal-video-player');
const modalNativeContainer = document.getElementById('modal-native-container');
const modalYouTubeContainer = document.getElementById('modal-youtube-container');
const modalYouTubeMount = document.getElementById('modal-youtube-mount');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalTitle = document.getElementById('modal-video-title');
const modalProject = document.getElementById('modal-video-project');
let modalSourcePreview = null;
let modalPreviewWasPlaying = false;
let modalYouTubePlayer = null;

const modalNativeVolumeControl = createVolumeControl({
  getMuted: () => modalPlayer.muted,
  getVolume: () => modalPlayer.volume,
  setMuted: (muted) => { modalPlayer.muted = muted; },
  setVolume: (volume) => { modalPlayer.volume = volume; },
  onPlay: () => modalPlayer.play().catch(() => {})
});
document.getElementById('modal-native-controls')?.appendChild(modalNativeVolumeControl.element);

const modalYouTubeVolumeControl = createYouTubeVolumeControl(() => modalYouTubePlayer?.playVideo());
document.getElementById('modal-youtube-controls')?.appendChild(modalYouTubeVolumeControl.element);

function clearModalYouTubePlayer() {
  modalYouTubePlayer?.destroy();
  modalYouTubePlayer = null;
  modalYouTubeMount?.replaceChildren();
  modalYouTubeVolumeControl.reset();
}

function openVideoModal(videoSrc, filePath, projectTitle, orientation = 'vertical', customTitle = '', sourcePreview = null) {
  if (!modal || !modalPlayer) return;
  clearModalYouTubePlayer();

  // Set modal format classes (vertical vs horizontal)
  modal.classList.remove('video-modal--vertical', 'video-modal--horizontal');
  modal.classList.add(orientation === 'vertical' ? 'video-modal--vertical' : 'video-modal--horizontal');
  if (sourcePreview?.videoWidth && sourcePreview?.videoHeight) {
    modalNativeContainer.style.aspectRatio = `${sourcePreview.videoWidth} / ${sourcePreview.videoHeight}`;
  } else {
    modalNativeContainer.style.aspectRatio = orientation === 'vertical' ? '9 / 16' : '16 / 9';
  }

  // Toggle containers
  if (modalYouTubeContainer) modalYouTubeContainer.style.display = 'none';
  if (modalNativeContainer) modalNativeContainer.style.display = 'flex';

  // Title
  if (customTitle) {
    modalTitle.textContent = customTitle;
  } else {
    const rawFileName = filePath.split('/').pop().replace(/\.[^/.]+$/, '');
    const cleanTitle = rawFileName
      .replace(/^PullVid\.com - /, '')
      .replace(/^COFITNESS_/, '')
      .replace(/^Incidentes graciosos - /, '')
      .replace(/^REEL /, '')
      .replace(/ - Sasha Goy.*$/, '');
    modalTitle.textContent = cleanTitle || rawFileName;
  }
  modalProject.textContent = projectTitle;

  modalPlayer.src = videoSrc;
  modalNativeVolumeControl.reset({ volume: DEFAULT_VIDEO_VOLUME, muted: false });
  modalPlayer.currentTime = 0;
  modalSourcePreview = sourcePreview;
  modalPreviewWasPlaying = Boolean(sourcePreview && !sourcePreview.paused);
  modalSourcePreview?.pause();

  modal.showModal();
  modalPlayer.play().catch(() => {});
}

function openYouTubeModal(youtubeId, videoTitle, projectTitle) {
  if (!modal || !modalYouTubeMount) return;

  // Set horizontal format
  modal.classList.remove('video-modal--vertical', 'video-modal--horizontal');
  modal.classList.add('video-modal--horizontal');

  // Pause & hide native video
  if (modalPlayer) {
    modalPlayer.pause();
    modalPlayer.removeAttribute('src');
  }
  if (modalNativeContainer) modalNativeContainer.style.display = 'none';

  // Show the YouTube player with the same 80% volume control as local videos.
  clearModalYouTubePlayer();
  if (modalYouTubeContainer) modalYouTubeContainer.style.display = 'flex';

  modalTitle.textContent = videoTitle;
  modalProject.textContent = projectTitle;

  modal.showModal();
  const playerMount = document.createElement('div');
  playerMount.className = 'video-modal__youtube-target';
  modalYouTubeMount.replaceChildren(playerMount);
  mountYouTubePlayer(playerMount, youtubeId, (player) => {
    modalYouTubePlayer = player;
    modalYouTubeVolumeControl.setPlayer(player);
  }, videoTitle);
}

function closeVideoModal() {
  if (!modal) return;

  if (modalPlayer) {
    modalPlayer.pause();
    modalPlayer.removeAttribute('src'); // Stop buffering
  }
  clearModalYouTubePlayer();

  modal.close();
  if (modalSourcePreview && modalPreviewWasPlaying && isInViewport(modalSourcePreview)) {
    modalSourcePreview.play().catch(() => {});
  }
  modalSourcePreview = null;
  modalPreviewWasPlaying = false;
}

function initModalEvents() {
  if (!modal) return;

  modalCloseBtn?.addEventListener('click', closeVideoModal);

  // Close when clicking outside of modal content (backdrop click / light dismiss)
  modal.addEventListener('click', (event) => {
    const inner = modal.querySelector('.video-modal__inner');
    if (!inner) return;
    const rect = inner.getBoundingClientRect();
    const isInDialog = (
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
      closeVideoModal();
    }
  });

  // Native cancel (Escape key)
  modal.addEventListener('cancel', () => {
    closeVideoModal();
  });
}

function initContactPanel() {
  const fab = document.getElementById('contact-fab');
  const panel = document.getElementById('contact-panel');
  const closeButton = document.getElementById('contact-panel-close');
  const form = document.getElementById('contact-form');
  if (!fab || !panel || !form) return;

  const setOpen = (open) => {
    panel.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    fab.classList.toggle('contact-fab--panel-open', open);
    if (open) {
      const focusTarget = window.matchMedia('(max-width: 640px)').matches
        ? closeButton
        : panel.querySelector('input');
      focusTarget?.focus({ preventScroll: true });
    } else {
      fab.focus({ preventScroll: true });
    }
  };

  fab.addEventListener('click', () => setOpen(panel.hidden));
  closeButton?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();
    const body = `${message}\n\nMi email: ${email}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('sasha.dgoy@gmail.com')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:sasha.dgoy@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const draft = window.open(gmailUrl, '_blank');

    if (draft) draft.opener = null;
    else window.location.href = mailtoUrl;
  });
}

function initMobileMenu() {
  const nav = document.querySelector('.nav');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!nav || !toggle || !links) return;

  const setOpen = (open) => {
    nav.classList.toggle('nav--open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('nav--open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) setOpen(false);
  });
}

function initNavScrollFade() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let framePending = false;
  const updateOpacity = () => {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      framePending = false;
      const fadeDistance = Math.max(nav.offsetHeight, 1);
      const progress = Math.min(window.scrollY / fadeDistance, 1);
      nav.style.opacity = String(1 - progress);
      nav.style.pointerEvents = progress >= 1 ? 'none' : '';
    });
  };

  updateOpacity();
  window.addEventListener('scroll', updateOpacity, { passive: true });
}

// ─── INIT ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initShowcaseCarousel();
  initFilters();
  initVideoObserver();
  initModalEvents();
  initContactPanel();
  initMobileMenu();
  initNavScrollFade();
});
