// Performance Academia — Preloader Logo & Interações essenciais
document.addEventListener('DOMContentLoaded', () => {
  // 0. Preloader — Logo Performance (Modo Fantasma → Cores Plenas)
  const preloader = document.getElementById('site-preloader');
  if (preloader) {
    const logoEl = document.getElementById('preloader-logo');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const MIN_DURATION_MS = 4000;
    const FALLBACK_LOAD_MS = 6000;
    const startTime = performance.now();

    let pageLoaded = document.readyState === 'complete';
    let dismissed = false;
    let rafId = null;

    const applyProgress = (rawProgress) => {
      const p = Math.max(0, Math.min(1, rawProgress));
      if (logoEl) {
        const opacity = 0.1 + 0.9 * p;
        const scale = 0.7 + 0.3 * (1 - Math.pow(1 - p, 1.35));

        logoEl.style.opacity = opacity.toFixed(3);
        logoEl.style.transform = `scale(${scale.toFixed(4)})`;
      }
    };

    const dismissPreloader = () => {
      if (dismissed) return;
      dismissed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      preloader.classList.add('is-hidden');
      document.body.classList.remove('preloader-active');
      window.setTimeout(() => {
        preloader.style.display = 'none';
      }, prefersReducedMotion ? 50 : 1300);
    };

    const scheduleReducedDismiss = () => {
      const remaining = Math.max(0, MIN_DURATION_MS - (performance.now() - startTime));
      window.setTimeout(dismissPreloader, remaining + 220);
    };

    if (!pageLoaded) {
      window.addEventListener(
        'load',
        () => {
          pageLoaded = true;
          if (prefersReducedMotion) {
            scheduleReducedDismiss();
          }
        },
        { once: true }
      );
    }

    // Garantia de fechamento caso algum recurso externo demore
    window.setTimeout(() => {
      pageLoaded = true;
      if (prefersReducedMotion) {
        scheduleReducedDismiss();
      }
    }, FALLBACK_LOAD_MS);

    if (prefersReducedMotion) {
      applyProgress(1);
      if (pageLoaded) {
        scheduleReducedDismiss();
      }
    } else {
      const eagerImages = Array.from(document.images).filter((img) => img.loading !== 'lazy');
      const totalAssets = eagerImages.length + 1; // +1 para fontes web
      let completedAssets = 0;
      let assetProgress = 0;

      const markAssetDone = () => {
        completedAssets += 1;
        assetProgress = Math.min(1, completedAssets / totalAssets);
      };

      eagerImages.forEach((img) => {
        if (img.complete) {
          markAssetDone();
        } else {
          img.addEventListener('load', markAssetDone, { once: true });
          img.addEventListener('error', markAssetDone, { once: true });
        }
      });

      const fontsReady =
        document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      fontsReady.then(markAssetDone, markAssetDone);

      let lastTime = startTime;
      let displayProgress = 0;
      let finishing = false;

      applyProgress(0);

      const tick = (now) => {
        const elapsed = now - startTime;
        const dt = Math.min(50, Math.max(0, now - lastTime));
        lastTime = now;

        const timeCap = Math.min(1, elapsed / MIN_DURATION_MS);
        let effectiveTarget;

        if (!pageLoaded) {
          const trickle = 0.88 * (1 - Math.exp(-elapsed / 2400));
          const rawLoadTarget = Math.min(0.9, Math.max(0.08 + assetProgress * 0.82, trickle));
          effectiveTarget = Math.min(timeCap, rawLoadTarget);
        } else {
          effectiveTarget = timeCap;
        }

        const nextProgress =
          displayProgress + (effectiveTarget - displayProgress) * Math.min(1, dt * 0.008);
        displayProgress = Math.max(displayProgress, nextProgress);
        applyProgress(displayProgress);

        if (!finishing && pageLoaded && elapsed >= MIN_DURATION_MS && displayProgress >= 0.99) {
          finishing = true;
          applyProgress(1);
          window.setTimeout(dismissPreloader, 120);
          return;
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    }
  }

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';

      // Fecha os demais itens para manter a leitura limpa
      faqItems.forEach((other) => {
        other.setAttribute('data-open', 'false');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Hero Clipe Cinematográfico em Frames (Canvas HD leve com Zoom suave)
  const heroSection = document.getElementById('inicio');
  const cinemaCanvas = document.getElementById('hero-cinema-canvas');
  const cinemaImg = document.getElementById('hero-cinema-source');

  if (heroSection && cinemaCanvas && cinemaImg) {
    const ctx = cinemaCanvas.getContext('2d', { alpha: false });
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Configuração cinematográfica: ciclo contínuo de 18s a 30fps (cadência de cinema leve)
    const LOOP_DURATION_MS = 18000;
    const FRAME_INTERVAL_MS = 1000 / 30;
    const MIN_ZOOM = 1.0;
    const MAX_ZOOM = 1.17;
    const START_FOCUS = { x: 0.54, y: 0.47 };
    const END_FOCUS = { x: 0.61, y: 0.43 };

    let canvasWidth = 0;
    let canvasHeight = 0;
    let isVisible = true;
    let rafId = null;
    let startTime = null;
    let lastFrameTime = 0;
    let pausedAt = null;

    const resizeCanvas = () => {
      const rect = heroSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = Math.max(1, Math.round(rect.width * dpr));
      canvasHeight = Math.max(1, Math.round(rect.height * dpr));

      if (cinemaCanvas.width !== canvasWidth || cinemaCanvas.height !== canvasHeight) {
        cinemaCanvas.width = canvasWidth;
        cinemaCanvas.height = canvasHeight;
      }

      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }
    };

    const drawFrame = (progress) => {
      if (!ctx || !cinemaImg.naturalWidth || !canvasWidth || !canvasHeight) return;

      // Smoothstep para desaceleração cinematográfica nas pontas do zoom
      const ease = progress * progress * (3 - 2 * progress);
      const zoom = MIN_ZOOM + (MAX_ZOOM - MIN_ZOOM) * ease;
      const focusX = START_FOCUS.x + (END_FOCUS.x - START_FOCUS.x) * ease;
      const focusY = START_FOCUS.y + (END_FOCUS.y - START_FOCUS.y) * ease;

      const imgW = cinemaImg.naturalWidth;
      const imgH = cinemaImg.naturalHeight;
      const imgAspect = imgW / imgH;
      const canvasAspect = canvasWidth / canvasHeight;

      // Calcula recorte proporcional ("object-fit: cover") preservando 100% da imagem original
      let baseW;
      let baseH;
      if (canvasAspect > imgAspect) {
        baseW = imgW;
        baseH = imgW / canvasAspect;
      } else {
        baseH = imgH;
        baseW = imgH * canvasAspect;
      }

      const cropW = baseW / zoom;
      const cropH = baseH / zoom;

      const rawX = imgW * focusX - cropW / 2;
      const rawY = imgH * focusY - cropH / 2;
      const sx = Math.max(0, Math.min(imgW - cropW, rawX));
      const sy = Math.max(0, Math.min(imgH - cropH, rawY));

      ctx.drawImage(cinemaImg, sx, sy, cropW, cropH, 0, 0, canvasWidth, canvasHeight);
    };

    const renderLoop = (now) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      if (startTime === null) startTime = now;

      // Limita a renderização a 30fps para manter leveza máxima sem perder fluidez
      if (now - lastFrameTime >= FRAME_INTERVAL_MS) {
        lastFrameTime = now;
        const elapsed = (now - startTime) % LOOP_DURATION_MS;
        const phase = (elapsed / LOOP_DURATION_MS) * Math.PI * 2;
        const wave = 0.5 - 0.5 * Math.cos(phase);
        drawFrame(wave);
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    const startLoop = () => {
      if (reduceMotion) {
        drawFrame(0.35);
        return;
      }
      if (pausedAt !== null && startTime !== null) {
        startTime += performance.now() - pausedAt;
        pausedAt = null;
      }
      if (rafId === null && isVisible && !document.hidden) {
        lastFrameTime = 0;
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const pauseLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        pausedAt = performance.now();
      }
    };

    const initCinema = () => {
      resizeCanvas();
      drawFrame(0);
      cinemaCanvas.classList.add('is-ready');
      startLoop();
    };

    if (cinemaImg.complete && cinemaImg.naturalWidth > 0) {
      initCinema();
    } else {
      cinemaImg.addEventListener('load', initCinema, { once: true });
    }

    // Atualiza resolução HD ao redimensionar a tela
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeCanvas();
        if (reduceMotion) {
          drawFrame(0.35);
        } else if (startTime !== null) {
          const elapsed = (performance.now() - startTime) % LOOP_DURATION_MS;
          const wave = 0.5 - 0.5 * Math.cos((elapsed / LOOP_DURATION_MS) * Math.PI * 2);
          drawFrame(wave);
        }
      }, 120);
    });

    // Pausa automaticamente quando o Hero sai da tela ou a aba fica oculta
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) {
            startLoop();
          } else {
            pauseLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        pauseLoop();
      } else if (isVisible) {
        startLoop();
      }
    });
  }

  // 4. Microinterações de Navegação: Barra de Progresso, Header Compacto e WhatsApp Flutuante
  const siteHeader = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const floatingWa = document.getElementById('floating-whatsapp');
  let scrollTicking = false;

  const updateScrollUI = () => {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (floatingWa && heroSection) {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      floatingWa.classList.toggle('is-visible', scrollY > heroBottom * 0.65);
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // 5. Scroll Spy no Menu Desktop
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const trackedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      return section ? { id, link, section } : null;
    })
    .filter(Boolean);

  if (trackedSections.length > 0 && 'IntersectionObserver' in window) {
    const setActiveNav = (activeId) => {
      trackedSections.forEach(({ id, link }) => {
        link.classList.toggle('is-active', id === activeId);
      });
    };

    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    trackedSections.forEach(({ section }) => spyObserver.observe(section));
  }

  // 6. Scroll Reveal Escalonado (Modalidades, Diferenciais e Passos + Linha Conectora)
  const revealElements = document.querySelectorAll('[data-reveal]');
  const stepsGrid = document.getElementById('steps-grid');
  const reduceMotionGlobal = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealElements.length > 0) {
    if (reduceMotionGlobal || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
      if (stepsGrid) stepsGrid.classList.add('is-inview');
    } else {
      document.documentElement.classList.add('js-reveal-ready');

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
            if (delay > 0) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add('is-revealed');
            observer.unobserve(el);
          });
        },
        {
          rootMargin: '0px 0px -10% 0px',
          threshold: 0.12,
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));

      if (stepsGrid) {
        const stepsObserver = new IntersectionObserver(
          (entries, observer) => {
            if (entries[0]?.isIntersecting) {
              stepsGrid.classList.add('is-inview');
              observer.unobserve(stepsGrid);
            }
          },
          { threshold: 0.2 }
        );
        stepsObserver.observe(stepsGrid);
      }
    }
  }

  // 7. Agenda Interativa de Aulas e Horários (Formato Calendário Semanal)
  const agendaSection = document.getElementById('agenda');
  const timelineEl = document.getElementById('gcal-timeline');
  const timeAxisEl = document.getElementById('gcal-time-axis');
  const gridViewport = document.getElementById('gcal-grid-viewport');

  if (agendaSection && timelineEl && timeAxisEl) {
    const START_HOUR = 6;
    const END_HOUR = 22;
    const HOUR_HEIGHT = 52;
    const WA_BASE = 'https://wa.me/5532999999999?text=';

    const ACTIVITY_NAMES = {
      musculacao: 'Musculação',
      funcional: 'Treino Funcional',
      pilates: 'Pilates Solo',
      spinning: 'Bike Indoor',
      fitdance: 'FitDance',
      lutas: 'Muay Thai / Boxe',
      alongamento: 'Alongamento & Core',
    };

    const DAY_NAMES = {
      seg: 'Segunda-feira',
      ter: 'Terça-feira',
      qua: 'Quarta-feira',
      qui: 'Quinta-feira',
      sex: 'Sexta-feira',
      sab: 'Sábado',
    };

    const PERIOD_RANGES = {
      manha: { start: 6, end: 12, label: 'Manhã (06h–12h)' },
      tarde: { start: 12, end: 18, label: 'Tarde (12h–18h)' },
      noite: { start: 18, end: 22, label: 'Noite (18h–22h)' },
    };

    // Grade semanal de aulas coletivas (Seg–Sex 06:00–22:00 | Sáb 09:00–14:00)
    const CLASSES_DATA = [
      // Manhã (06h–12h)
      { day: 'seg', start: '07:00', duration: 50, activity: 'funcional' },
      { day: 'qua', start: '07:00', duration: 50, activity: 'funcional' },
      { day: 'sex', start: '07:00', duration: 50, activity: 'funcional' },
      { day: 'ter', start: '07:00', duration: 50, activity: 'pilates' },
      { day: 'qui', start: '07:00', duration: 50, activity: 'pilates' },

      { day: 'seg', start: '08:00', duration: 45, activity: 'spinning' },
      { day: 'qua', start: '08:00', duration: 45, activity: 'spinning' },
      { day: 'sex', start: '08:00', duration: 45, activity: 'spinning' },
      { day: 'ter', start: '08:00', duration: 45, activity: 'alongamento' },
      { day: 'qui', start: '08:00', duration: 45, activity: 'alongamento' },

      { day: 'seg', start: '09:30', duration: 50, activity: 'pilates' },
      { day: 'qua', start: '09:30', duration: 50, activity: 'pilates' },
      { day: 'sex', start: '09:30', duration: 50, activity: 'pilates' },
      { day: 'ter', start: '09:30', duration: 50, activity: 'fitdance' },
      { day: 'qui', start: '09:30', duration: 50, activity: 'fitdance' },
      { day: 'sab', start: '09:30', duration: 50, activity: 'funcional' },

      { day: 'seg', start: '10:45', duration: 50, activity: 'alongamento' },
      { day: 'qua', start: '10:45', duration: 50, activity: 'alongamento' },
      { day: 'sab', start: '10:45', duration: 50, activity: 'fitdance' },

      // Tarde (12h–18h)
      { day: 'ter', start: '12:15', duration: 45, activity: 'funcional' },
      { day: 'qui', start: '12:15', duration: 45, activity: 'funcional' },
      { day: 'sab', start: '12:15', duration: 45, activity: 'alongamento' },

      { day: 'seg', start: '15:00', duration: 50, activity: 'pilates' },
      { day: 'qua', start: '15:00', duration: 50, activity: 'pilates' },
      { day: 'sex', start: '15:00', duration: 50, activity: 'pilates' },

      { day: 'ter', start: '16:30', duration: 45, activity: 'alongamento' },
      { day: 'qui', start: '16:30', duration: 45, activity: 'alongamento' },

      // Noite (18h–22h)
      { day: 'seg', start: '18:00', duration: 45, activity: 'spinning' },
      { day: 'qua', start: '18:00', duration: 45, activity: 'spinning' },
      { day: 'sex', start: '18:00', duration: 45, activity: 'spinning' },
      { day: 'ter', start: '18:00', duration: 50, activity: 'pilates' },
      { day: 'qui', start: '18:00', duration: 50, activity: 'pilates' },

      { day: 'seg', start: '19:00', duration: 50, activity: 'funcional' },
      { day: 'qua', start: '19:00', duration: 50, activity: 'funcional' },
      { day: 'sex', start: '19:00', duration: 50, activity: 'funcional' },
      { day: 'ter', start: '19:00', duration: 50, activity: 'fitdance' },
      { day: 'qui', start: '19:00', duration: 50, activity: 'fitdance' },

      { day: 'seg', start: '20:00', duration: 50, activity: 'lutas' },
      { day: 'qua', start: '20:00', duration: 50, activity: 'lutas' },
      { day: 'sex', start: '20:00', duration: 50, activity: 'lutas' },
      { day: 'ter', start: '20:00', duration: 45, activity: 'spinning' },
      { day: 'qui', start: '20:00', duration: 45, activity: 'spinning' },

      { day: 'seg', start: '21:00', duration: 45, activity: 'alongamento' },
      { day: 'qua', start: '21:00', duration: 45, activity: 'alongamento' },
    ];

    const parseMinutes = (hhmm) => {
      const [h, m] = hhmm.split(':').map(Number);
      return h * 60 + m;
    };

    const formatMinutes = (totalMin) => {
      const h = String(Math.floor(totalMin / 60)).padStart(2, '0');
      const m = String(totalMin % 60).padStart(2, '0');
      return `${h}:${m}`;
    };

    const getPeriodForMinutes = (startMin) => {
      const hour = startMin / 60;
      if (hour < 12) return 'manha';
      if (hour < 18) return 'tarde';
      return 'noite';
    };

    // 1. Constrói o eixo de horas (06:00 às 21:00)
    for (let h = START_HOUR; h < END_HOUR; h += 1) {
      const label = document.createElement('span');
      label.className = `gcal-hour-label${h === START_HOUR ? ' is-first' : ''}`;
      label.style.top = `${(h - START_HOUR) * HOUR_HEIGHT}px`;
      label.textContent = `${String(h).padStart(2, '0')}:00`;
      timeAxisEl.appendChild(label);
    }

    // 2. Prepara faixas de período e faixas fechadas do sábado
    const dayCols = Array.from(timelineEl.querySelectorAll('.gcal-day-col[data-day]'));
    const dayColMap = {};
    const periodBands = [];

    dayCols.forEach((col) => {
      const day = col.getAttribute('data-day');
      dayColMap[day] = col;

      const band = document.createElement('div');
      band.className = 'gcal-period-band hidden';
      col.appendChild(band);
      periodBands.push(band);
    });

    const satCol = dayColMap.sab;
    if (satCol) {
      const morningClosed = document.createElement('div');
      morningClosed.className = 'gcal-closed-band';
      morningClosed.style.top = '0px';
      morningClosed.style.height = `${(9 - START_HOUR) * HOUR_HEIGHT}px`;
      morningClosed.innerHTML = '<span>Abre às 09h</span>';
      satCol.appendChild(morningClosed);

      const afternoonClosed = document.createElement('div');
      afternoonClosed.className = 'gcal-closed-band';
      afternoonClosed.style.top = `${(14 - START_HOUR) * HOUR_HEIGHT}px`;
      afternoonClosed.style.height = `${(END_HOUR - 14) * HOUR_HEIGHT}px`;
      afternoonClosed.innerHTML = '<span>Fecha às 14h</span>';
      satCol.appendChild(afternoonClosed);
    }

    // 3. Renderiza os blocos de aula na timeline
    const eventButtons = [];
    CLASSES_DATA.forEach((item) => {
      const col = dayColMap[item.day];
      if (!col) return;

      const startMin = parseMinutes(item.start);
      const endMin = startMin + item.duration;
      const topPx = ((startMin - START_HOUR * 60) / 60) * HOUR_HEIGHT;
      const heightPx = Math.max(36, (item.duration / 60) * HOUR_HEIGHT - 2);
      const period = getPeriodForMinutes(startMin);
      const label = ACTIVITY_NAMES[item.activity] || item.activity;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gcal-event';
      btn.style.top = `${topPx}px`;
      btn.style.height = `${heightPx}px`;
      btn.setAttribute('data-activity', item.activity);
      btn.setAttribute('data-day', item.day);
      btn.setAttribute('data-start', item.start);
      btn.setAttribute('data-period', period);
      btn.setAttribute('data-label', label);
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
        <span class="gcal-event-time">${item.start} – ${formatMinutes(endMin)}</span>
        <span class="gcal-event-title">${label}</span>
      `;

      col.appendChild(btn);
      eventButtons.push(btn);
    });

    // 4. Linha sutil de horário atual (caso entre 06h e 22h)
    const nowLine = document.getElementById('gcal-now-line');
    if (nowLine) {
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      if (nowMin >= START_HOUR * 60 && nowMin <= END_HOUR * 60) {
        nowLine.style.top = `${((nowMin - START_HOUR * 60) / 60) * HOUR_HEIGHT}px`;
        nowLine.classList.remove('hidden');
      }
    }

    // Referências de UI
    const activityButtons = Array.from(agendaSection.querySelectorAll('.gcal-activity-item[data-filter-activity]'));
    const allActivitiesBtn = document.getElementById('schedule-all-activities-btn');
    const dayChipButtons = Array.from(agendaSection.querySelectorAll('.gcal-day-chip[data-filter-day]'));
    const dayResetButtons = Array.from(agendaSection.querySelectorAll('.gcal-mini-reset[data-filter-day]'));
    const colHeaders = Array.from(agendaSection.querySelectorAll('.gcal-col-header[data-col-day]'));
    const periodTabs = Array.from(agendaSection.querySelectorAll('.gcal-period-tab[data-period]'));
    const periodItems = Array.from(agendaSection.querySelectorAll('.gcal-period-item[data-period]'));
    const alldayButtons = Array.from(agendaSection.querySelectorAll('.gcal-allday-event'));
    const summaryEl = document.getElementById('schedule-summary');
    const clearBtn = document.getElementById('schedule-clear-btn');
    const waCtaEl = document.getElementById('schedule-wa-cta');
    const scrollXEl = agendaSection.querySelector('.gcal-scroll-x');

    const state = {
      activities: new Set(), // vazio = todas ativas
      day: 'all',
      period: 'all',
      focusedEvent: null,
    };

    const scrollDayIntoView = (day) => {
      if (!scrollXEl || day === 'all') return;
      const header = agendaSection.querySelector(`.gcal-col-header[data-col-day="${day}"]`);
      if (!header) return;
      const wrapRect = scrollXEl.getBoundingClientRect();
      const headRect = header.getBoundingClientRect();
      if (headRect.left < wrapRect.left + 64 || headRect.right > wrapRect.right) {
        scrollXEl.scrollTo({
          left: Math.max(0, header.offsetLeft - 72),
          behavior: reduceMotionGlobal ? 'auto' : 'smooth',
        });
      }
    };

    const scrollToPeriod = (period) => {
      if (!gridViewport || period === 'all') return;
      const range = PERIOD_RANGES[period];
      if (!range) return;
      const targetTop = Math.max(0, (range.start - START_HOUR) * HOUR_HEIGHT - 12);
      gridViewport.scrollTo({
        top: targetTop,
        behavior: reduceMotionGlobal ? 'auto' : 'smooth',
      });
    };

    const renderCalendar = () => {
      const hasActivities = state.activities.size > 0;
      const hasDay = state.day !== 'all';
      const hasPeriod = state.period !== 'all';
      const hasFilter = hasActivities || hasDay || hasPeriod;

      // Sidebar: checkboxes de atividades
      activityButtons.forEach((btn) => {
        const slug = btn.getAttribute('data-filter-activity');
        const checked = !hasActivities || state.activities.has(slug);
        btn.classList.toggle('is-checked', checked);
        btn.setAttribute('aria-pressed', String(checked));
      });

      // Sidebar: dias da semana
      dayChipButtons.forEach((btn) => {
        const active = btn.getAttribute('data-filter-day') === state.day;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      // Cabeçalhos das colunas de dia
      colHeaders.forEach((btn) => {
        const active = btn.getAttribute('data-col-day') === state.day;
        btn.classList.toggle('is-day-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      // Colunas do calendário
      dayCols.forEach((col) => {
        const active = hasDay && col.getAttribute('data-day') === state.day;
        col.classList.toggle('is-day-col-active', active);
      });

      // Faixa de destaque do período
      const activeRange = hasPeriod ? PERIOD_RANGES[state.period] : null;
      periodBands.forEach((band) => {
        if (!activeRange) {
          band.classList.add('hidden');
        } else {
          band.style.top = `${(activeRange.start - START_HOUR) * HOUR_HEIGHT}px`;
          band.style.height = `${(activeRange.end - activeRange.start) * HOUR_HEIGHT}px`;
          band.classList.remove('hidden');
        }
      });

      // Abas e lista lateral de períodos
      periodTabs.forEach((tab) => {
        const active = tab.getAttribute('data-period') === state.period;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });

      periodItems.forEach((item) => {
        const active = item.getAttribute('data-period') === state.period;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      timelineEl.classList.toggle('has-filter', hasFilter);

      // Eventos coletivos na timeline
      let matchedCount = 0;
      eventButtons.forEach((ev) => {
        const evAct = ev.getAttribute('data-activity');
        const evDay = ev.getAttribute('data-day');
        const evPeriod = ev.getAttribute('data-period');

        const matchAct = !hasActivities || state.activities.has(evAct);
        const matchDay = !hasDay || evDay === state.day;
        const matchPeriod = !hasPeriod || evPeriod === state.period;
        const isMatch = matchAct && matchDay && matchPeriod;
        const isFocused = state.focusedEvent === ev;

        if (isMatch) matchedCount += 1;

        ev.classList.toggle('is-highlighted', hasFilter && isMatch);
        ev.classList.toggle('is-dimmed', hasFilter && !isMatch);
        ev.classList.toggle('is-focused', isFocused);
        ev.setAttribute('aria-pressed', String(hasFilter && isMatch));
      });

      // Linha integral de Musculação
      const muscMatchesAct = !hasActivities || state.activities.has('musculacao');
      alldayButtons.forEach((bar) => {
        const daysList = (bar.getAttribute('data-days') || '').split(',');
        const matchDay = !hasDay || daysList.includes(state.day);
        const isMatch = muscMatchesAct && matchDay;

        bar.classList.toggle('is-highlighted', hasFilter && isMatch);
        bar.classList.toggle('is-dimmed', hasFilter && !isMatch);
        bar.setAttribute('aria-pressed', String(hasFilter && isMatch));
      });

      // Resumo e botão limpar
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !hasFilter);
      }

      const selectedLabels = Array.from(state.activities).map((slug) => ACTIVITY_NAMES[slug] || slug);
      const dayLabel = hasDay ? DAY_NAMES[state.day] : '';
      const periodLabel = hasPeriod ? PERIOD_RANGES[state.period].label : '';

      if (summaryEl) {
        if (!hasFilter) {
          summaryEl.textContent = 'Clique em uma atividade, período ou dia para destacar os horários.';
        } else {
          const parts = [];
          if (selectedLabels.length > 0) parts.push(selectedLabels.join(' + '));
          if (dayLabel) parts.push(dayLabel);
          if (periodLabel) parts.push(periodLabel);

          const muscOnly = selectedLabels.length === 1 && state.activities.has('musculacao');
          if (muscOnly) {
            const hoursText = state.day === 'sab' ? '09:00 às 14:00' : 'Seg–Sex 06h–22h • Sáb 09h–14h';
            summaryEl.textContent = `Destacando: ${parts.join(' • ')} (${hoursText}).`;
          } else if (matchedCount === 0 && !muscMatchesAct) {
            summaryEl.textContent = `Nenhuma aula coletiva para ${parts.join(' • ')} — experimente outro período ou a Musculação.`;
          } else {
            const plural = matchedCount === 1 ? 'aula' : 'aulas';
            const extraMusc = muscMatchesAct ? ' + Musculação livre' : '';
            summaryEl.textContent = `Destacando: ${parts.join(' • ')} (${matchedCount} ${plural}${extraMusc}).`;
          }
        }
      }

      // CTA WhatsApp contextual
      if (waCtaEl) {
        let waText = 'Olá! Gostaria de agendar uma aula experimental na Performance Academia.';
        if (state.focusedEvent) {
          const evTitle = state.focusedEvent.getAttribute('data-label');
          const evDay = DAY_NAMES[state.focusedEvent.getAttribute('data-day')] || '';
          const evStart = state.focusedEvent.getAttribute('data-start');
          waText = `Olá! Gostaria de agendar uma aula experimental de ${evTitle} (${evDay} às ${evStart}).`;
        } else if (hasFilter) {
          const parts = [];
          if (selectedLabels.length > 0) parts.push(selectedLabels.join(', '));
          if (dayLabel) parts.push(dayLabel);
          if (periodLabel) parts.push(periodLabel);
          waText = `Olá! Gostaria de saber mais sobre os horários de ${parts.join(' - ')}.`;
        }
        waCtaEl.setAttribute('href', WA_BASE + encodeURIComponent(waText));
      }
    };

    // Eventos da sidebar: Atividades (multi-seleção fluida)
    activityButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.getAttribute('data-filter-activity');
        state.focusedEvent = null;

        if (state.activities.size === 0) {
          state.activities.add(slug);
        } else if (state.activities.has(slug)) {
          state.activities.delete(slug);
        } else {
          state.activities.add(slug);
        }
        renderCalendar();
      });
    });

    if (allActivitiesBtn) {
      allActivitiesBtn.addEventListener('click', () => {
        state.activities.clear();
        state.focusedEvent = null;
        renderCalendar();
      });
    }

    // Eventos de dia (sidebar + cabeçalhos das colunas)
    const toggleDay = (chosenDay) => {
      state.day = chosenDay === state.day || chosenDay === 'all' ? 'all' : chosenDay;
      state.focusedEvent = null;
      renderCalendar();
      if (state.day !== 'all') {
        scrollDayIntoView(state.day);
      }
    };

    dayChipButtons.forEach((btn) => {
      btn.addEventListener('click', () => toggleDay(btn.getAttribute('data-filter-day')));
    });

    dayResetButtons.forEach((btn) => {
      btn.addEventListener('click', () => toggleDay('all'));
    });

    colHeaders.forEach((btn) => {
      btn.addEventListener('click', () => toggleDay(btn.getAttribute('data-col-day')));
    });

    // Eventos de período (topo + sidebar)
    const selectPeriod = (chosenPeriod) => {
      state.period = chosenPeriod === state.period && chosenPeriod !== 'all' ? 'all' : chosenPeriod;
      state.focusedEvent = null;
      renderCalendar();
      if (state.period !== 'all') {
        scrollToPeriod(state.period);
      }
    };

    periodTabs.forEach((tab) => {
      tab.addEventListener('click', () => selectPeriod(tab.getAttribute('data-period')));
    });

    periodItems.forEach((item) => {
      item.addEventListener('click', () => selectPeriod(item.getAttribute('data-period')));
    });

    // Clique em aula na grade horária
    eventButtons.forEach((ev) => {
      ev.addEventListener('click', () => {
        const evAct = ev.getAttribute('data-activity');
        const evDay = ev.getAttribute('data-day');
        const evPeriod = ev.getAttribute('data-period');

        if (state.focusedEvent === ev) {
          state.activities.clear();
          state.focusedEvent = null;
        } else {
          state.activities = new Set([evAct]);
          state.focusedEvent = ev;
          if (state.day !== 'all' && state.day !== evDay) state.day = 'all';
          if (state.period !== 'all' && state.period !== evPeriod) state.period = 'all';
        }
        renderCalendar();
      });
    });

    // Clique na barra de Musculação (All-day)
    alldayButtons.forEach((bar) => {
      bar.addEventListener('click', () => {
        const days = (bar.getAttribute('data-days') || '').split(',');
        state.focusedEvent = null;

        if (days.length === 1 && days[0] === 'sab') {
          const sameSat = state.activities.size === 1 && state.activities.has('musculacao') && state.day === 'sab';
          if (sameSat) {
            state.activities.clear();
            state.day = 'all';
          } else {
            state.activities = new Set(['musculacao']);
            state.day = 'sab';
          }
        } else {
          const sameMusc = state.activities.size === 1 && state.activities.has('musculacao') && state.day === 'all';
          if (sameMusc) {
            state.activities.clear();
          } else {
            state.activities = new Set(['musculacao']);
            if (state.day === 'sab') state.day = 'all';
          }
        }
        renderCalendar();
      });
    });

    // Botão Limpar filtros
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.activities.clear();
        state.day = 'all';
        state.period = 'all';
        state.focusedEvent = null;
        renderCalendar();
      });
    }

    renderCalendar();
  }
});
