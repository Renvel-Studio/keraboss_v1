/** Lightweight baseline homepage interactions (header state, paint wipe switcher, callout steps, video toggle). */
export function mountHomeUi(): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const hero = document.querySelector<HTMLElement>('[data-home-hero]');

  // 1. Transparent-to-solid sticky header synced instantly on scroll, jump, or load
  if (header && hero) {
    const syncHeader = () => {
      const solid = hero.getBoundingClientRect().bottom <= header.offsetHeight + 8;
      header.setAttribute('data-header-solid', solid ? 'true' : 'false');
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('resize', syncHeader, { passive: true });
    window.addEventListener('hashchange', syncHeader);
  }

  // 2. Hero background video: always autoplay muted on entry, with minimal play/pause icon toggle
  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  const videoToggle = document.querySelector<HTMLButtonElement>('[data-hero-video-toggle]');
  if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    void video.play().catch(() => {});

    if (videoToggle) {
      const en = document.documentElement.lang === 'en';
      const syncVideoState = () => {
        const paused = video.paused;
        videoToggle.dataset.paused = String(paused);
        videoToggle.setAttribute('aria-pressed', String(paused));
        videoToggle.setAttribute(
          'aria-label',
          paused
            ? en
              ? 'Play background video'
              : 'Αναπαραγωγή βίντεο'
            : en
              ? 'Pause background video'
              : 'Παύση βίντεο',
        );
      };

      video.addEventListener('play', syncVideoState);
      video.addEventListener('pause', syncVideoState);
      syncVideoState();

      videoToggle.addEventListener('click', () => {
        if (video.paused) {
          video.muted = true;
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
        syncVideoState();
      });
    }
  }

  // 3. Interactive 4-color studio switcher with clip-path paint sweep
  const paintTriggers = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-paint-trigger]'),
  );
  const studioCars = Array.from(document.querySelectorAll<HTMLElement>('[data-studio-car]'));
  const paintActiveName = document.querySelector<HTMLElement>('[data-paint-active-name]');
  let activePaint = paintTriggers[0]?.dataset.paintTrigger ?? 'highway-yellow';
  let wipeTimer = 0;

  paintTriggers.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.paintTrigger;
      if (!target || target === activePaint) return;
      const previous = activePaint;
      activePaint = target;
      window.clearTimeout(wipeTimer);

      if (paintActiveName && button.dataset.paintLabel) {
        paintActiveName.textContent = button.dataset.paintLabel;
      }

      paintTriggers.forEach((item) => {
        const isTarget = item.dataset.paintTrigger === target;
        item.classList.toggle('is-active', isTarget);
        item.setAttribute('aria-pressed', String(isTarget));
      });

      studioCars.forEach((car) => {
        const id = car.dataset.studioCar;
        car.classList.remove('is-previous', 'is-wiping');
        if (id === previous) {
          car.classList.remove('is-active');
          car.classList.add('is-previous');
        } else if (id === target) {
          car.classList.add('is-active', 'is-wiping');
        } else {
          car.classList.remove('is-active');
        }
      });

      wipeTimer = window.setTimeout(() => {
        studioCars.forEach((car) => car.classList.remove('is-previous', 'is-wiping'));
      }, 650);
    });
  });

  // 4. Pinned 100dvh 3D Vertical Mechanical Drum synced 1:1 with scroll track
  const assemblyStage = document.querySelector<HTMLElement>('[data-assembly-stage]');
  const trackEl = document.querySelector<HTMLElement>('[data-assembly-track]');
  const progressFillEl = document.querySelector<HTMLElement>('[data-assembly-progress]');
  const drumCards = Array.from(document.querySelectorAll<HTMLElement>('[data-drum-card]'));
  const drumDots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-step-dot]'));

  if (assemblyStage && trackEl && drumCards.length) {
    const count = drumCards.length;
    const maxIdx = count - 1;
    let activeStep = -1;
    let rafId = 0;

    const getScrollBounds = () => {
      const rect = trackEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const startY = window.scrollY + rect.top;
      return { startY, totalScrollable };
    };

    const renderDrum = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const floatIdx = clamped * maxIdx;
      const nearest = Math.round(floatIdx);
      const isDesktop = window.matchMedia('(min-width: 56rem)').matches;
      const yStep = isDesktop ? 92 : 84;
      const zDepth = isDesktop ? 5.5 : 4.2;

      drumCards.forEach((card, idx) => {
        const delta = idx - floatIdx;
        const abs = Math.abs(delta);
        const angle = Math.max(-52, Math.min(52, -delta * 34));
        const translateY = delta * yStep;
        const translateZ = -Math.min(1.6, abs) * zDepth;
        const scale = Math.max(0.84, 1 - abs * 0.11);
        const opacity = abs >= 1.35 ? 0 : Math.max(0, 1 - abs * 0.72);
        const isActive = idx === nearest;
        const isVisible = abs < 1.25;

        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, ${translateZ.toFixed(2)}rem) rotateX(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(10 - Math.round(abs * 4));
        card.classList.toggle('is-active', isActive);
        card.classList.toggle('is-visible', isVisible);
        card.setAttribute('aria-hidden', String(!isActive));
        card
          .querySelector<HTMLButtonElement>('[data-step-trigger]')
          ?.setAttribute('aria-pressed', String(isActive));
      });

      if (nearest !== activeStep) {
        activeStep = nearest;
        assemblyStage.dataset.activeStep = String(nearest);
        drumDots.forEach((dot, idx) => {
          const active = idx === nearest;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-pressed', String(active));
        });
      }

      if (progressFillEl) {
        const fill = 0.25 + clamped * 0.75;
        progressFillEl.style.transform = `scaleX(${fill.toFixed(4)})`;
      }
    };

    const syncFromScroll = () => {
      rafId = 0;
      const rect = trackEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const progress = -rect.top / totalScrollable;
      renderDrum(progress);
    };

    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const scrollToIndex = (index: number) => {
      const { startY, totalScrollable } = getScrollBounds();
      const targetProgress = maxIdx > 0 ? index / maxIdx : 0;
      window.scrollTo({
        top: startY + targetProgress * totalScrollable,
        behavior: 'smooth',
      });
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncFromScroll();

    drumCards.forEach((card, idx) => {
      const btn = card.querySelector<HTMLButtonElement>('[data-step-trigger]');
      btn?.addEventListener('click', () => scrollToIndex(idx));
    });
    drumDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => scrollToIndex(idx));
    });
  }
}
