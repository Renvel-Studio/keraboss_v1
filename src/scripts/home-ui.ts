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

  // 2. Hero background video accessibility toggle & reduced-motion pause
  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  const videoToggle = document.querySelector<HTMLButtonElement>('[data-hero-video-toggle]');
  const videoLabel = document.querySelector<HTMLElement>('[data-hero-video-label]');
  if (video && videoToggle) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      video.pause();
    } else {
      const en = document.documentElement.lang === 'en';
      videoToggle.addEventListener('click', () => {
        const paused = !video.paused;
        if (paused) {
          video.pause();
        } else {
          void video.play().catch(() => {});
        }
        videoToggle.setAttribute('aria-pressed', String(paused));
        if (videoLabel) {
          videoLabel.textContent = paused
            ? en
              ? 'Play reel'
              : 'Αναπαραγωγή'
            : en
              ? 'Pause reel'
              : 'Παύση βίντεο';
        }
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

  // 4. Universal scroll-linked studio showcase (Desktop left-sticky + Mobile top-sticky)
  const assemblyStage = document.querySelector<HTMLElement>('[data-assembly-stage]');
  const stickyEl = document.querySelector<HTMLElement>('[data-studio-sticky]');
  const cameraEl = document.querySelector<HTMLElement>('[data-studio-camera]');
  const progressFillEl = document.querySelector<HTMLElement>('[data-assembly-progress]');
  const stepItems = Array.from(document.querySelectorAll<HTMLElement>('[data-assembly-step]'));

  if (assemblyStage && stepItems.length) {
    let activeStep = 0;
    let rafId = 0;

    const getAnchorY = () => {
      const isDesktop = window.matchMedia('(min-width: 56rem)').matches;
      if (isDesktop || !stickyEl) {
        return window.innerHeight * 0.48;
      }
      const stickyBottom = Math.min(
        window.innerHeight * 0.62,
        Math.max(120, stickyEl.getBoundingClientRect().bottom),
      );
      return stickyBottom + (window.innerHeight - stickyBottom) * 0.36;
    };

    const setActiveStep = (index: number) => {
      if (index === activeStep && assemblyStage.dataset.activeStep === String(index)) return;
      activeStep = index;
      assemblyStage.dataset.activeStep = String(index);
      if (cameraEl) cameraEl.dataset.activeStep = String(index);

      stepItems.forEach((item, idx) => {
        const active = idx === index;
        item.classList.toggle('is-active', active);
        item
          .querySelector<HTMLButtonElement>('[data-step-trigger]')
          ?.setAttribute('aria-pressed', String(active));
      });

      if (progressFillEl) {
        progressFillEl.style.transform = `scaleX(${((index + 1) / stepItems.length).toFixed(4)})`;
      }
    };

    const syncFromScroll = () => {
      rafId = 0;
      const anchorY = getAnchorY();
      let bestIndex = activeStep;
      let bestDist = Number.POSITIVE_INFINITY;

      stepItems.forEach((item, idx) => {
        const rect = item.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const dist = Math.abs(mid - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIndex = idx;
        }
      });

      if (bestIndex !== activeStep) {
        setActiveStep(bestIndex);
      }
    };

    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncFromScroll();

    stepItems.forEach((item, idx) => {
      const btn = item.querySelector<HTMLButtonElement>('[data-step-trigger]');
      btn?.addEventListener('click', () => {
        setActiveStep(idx);
        const anchorY = getAnchorY();
        const rect = item.getBoundingClientRect();
        const targetTop = Math.max(0, window.scrollY + (rect.top + rect.height * 0.5 - anchorY));
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      });
    });
  }
}
