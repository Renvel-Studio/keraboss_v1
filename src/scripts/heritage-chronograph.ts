/** Scroll-driven automotive tachometer dial & museum archive choreography for HeritageChronograph. */
export function mountHeritageChronograph(): void {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-heritage-chrono]'));
  if (!roots.length) return;

  roots.forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-chrono-track]');
    if (!track) return;

    const stories = Array.from(root.querySelectorAll<HTMLElement>('[data-chrono-story]'));
    const plates = Array.from(root.querySelectorAll<HTMLElement>('[data-chrono-plate]'));
    const ticks = Array.from(root.querySelectorAll<SVGLineElement>('[data-chrono-tick]'));
    const dialStops = Array.from(root.querySelectorAll<SVGGElement>('[data-chrono-stop]'));
    const jumpBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-chrono-jump]'));
    const arcFill = root.querySelector<SVGPathElement>('[data-chrono-arc-fill]');
    const yearBig = root.querySelector<HTMLElement>('[data-chrono-year-big]');
    const watermark = root.querySelector<HTMLElement>('[data-chrono-watermark]');
    const indexLabel = root.querySelector<HTMLElement>('[data-chrono-index-label]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-chrono-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-chrono-next]');

    const total = stories.length;
    if (!total) return;

    const totalTicks = Math.max(1, ticks.length - 1);
    const arcLength = Number(arcFill?.dataset.arcLength ?? 726);
    const dialYears = jumpBtns.map((btn) => btn.textContent?.trim() ?? '');

    let activeIndex = -1;
    let lastLitTick = -1;
    let rafId = 0;

    const applyChapter = (index: number) => {
      if (index === activeIndex) return;
      activeIndex = index;
      root.dataset.activeIndex = String(index);

      stories.forEach((el, idx) => {
        const active = idx === index;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-hidden', String(!active));
      });

      plates.forEach((el, idx) => {
        const active = idx === index;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-hidden', String(!active));
      });

      dialStops.forEach((el, idx) => {
        el.classList.toggle('is-active', idx === index);
        el.classList.toggle('is-passed', idx < index);
      });

      jumpBtns.forEach((btn, idx) => {
        const active = idx === index;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      const yearText = dialYears[index];
      if (yearText) {
        if (yearBig) yearBig.textContent = yearText;
        if (watermark) watermark.textContent = yearText;
      }
      if (indexLabel) indexLabel.textContent = String(index + 1).padStart(2, '0');
      if (prevBtn) prevBtn.disabled = index <= 0;
      if (nextBtn) nextBtn.disabled = index >= total - 1;
    };

    const applyDialProgress = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      if (arcFill) {
        arcFill.style.strokeDashoffset = (arcLength * (1 - clamped)).toFixed(2);
      }

      const litTick = Math.round(clamped * totalTicks);
      if (litTick !== lastLitTick) {
        lastLitTick = litTick;
        ticks.forEach((tick, i) => {
          tick.classList.toggle('is-lit', i <= litTick);
          tick.classList.toggle('is-needle', i === litTick);
        });
      }

      const chapterIndex = Math.min(total - 1, Math.round(clamped * (total - 1)));
      applyChapter(chapterIndex);
    };

    const syncFromScroll = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = -rect.top / scrollable;
      applyDialProgress(progress);
    };

    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const scrollToChapter = (targetIndex: number) => {
      const clampedIdx = Math.max(0, Math.min(total - 1, targetIndex));
      const rect = track.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const targetProgress = total > 1 ? clampedIdx / (total - 1) : 0;
      window.scrollTo({
        top: Math.round(trackTop + targetProgress * scrollable),
        behavior: 'smooth',
      });
    };

    jumpBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => scrollToChapter(idx));
    });
    prevBtn?.addEventListener('click', () => scrollToChapter(activeIndex - 1));
    nextBtn?.addEventListener('click', () => scrollToChapter(activeIndex + 1));

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncFromScroll();
  });
}
