/**
 * Minimal Split Editorial Collection:
 * - Uncropped photograph on the left + synchronized editorial text on the right
 * - Scroll dissolves the active photo & text out cleanly before gliding the next pair in
 * - Full-screen lightbox on click
 */

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const smooth = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

export function mountMediaDriveThrough(): void {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-drive]'));
  if (!roots.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  roots.forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-drive-track]');
    const plates = Array.from(root.querySelectorAll<HTMLElement>('[data-drive-plate]'));
    const stories = Array.from(root.querySelectorAll<HTMLElement>('[data-drive-story]'));
    const openers = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-drive-open]'));
    const progressLine = root.querySelector<HTMLElement>('[data-drive-progress]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-drive-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-drive-next]');
    const currentEl = root.querySelector<HTMLElement>('[data-drive-current]');

    const dialog = root.querySelector<HTMLDialogElement>('[data-media-lightbox]');
    const lbImg = dialog?.querySelector<HTMLImageElement>('[data-lightbox-img]');
    const lbCaption = dialog?.querySelector<HTMLElement>('[data-lightbox-caption]');
    const lbCounter = dialog?.querySelector<HTMLElement>('[data-lightbox-counter]');
    const lbThumbs = dialog?.querySelector<HTMLElement>('[data-lightbox-thumbs]');
    const lbClose = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-close]');
    const lbPrev = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
    const lbNext = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-next]');

    const count = plates.length;
    if (!track || count < 2) return;

    const codes = plates.map((_, i) => String(i + 1).padStart(2, '0'));
    const totalCode = String(count).padStart(2, '0');
    let activeIndex = 0;

    // ─── Lightbox ───
    let lbIndex = 0;
    const showLightbox = (idx: number) => {
      if (!lbImg) return;
      lbIndex = (idx + count) % count;
      const btn = openers[lbIndex];
      if (!btn) return;
      lbImg.src = btn.dataset.fullSrc ?? '';
      lbImg.alt = btn.dataset.fullAlt ?? '';
      if (lbCaption) lbCaption.textContent = btn.dataset.fullLabel ?? '';
      if (lbCounter) lbCounter.textContent = `${codes[lbIndex]} / ${totalCode}`;
      lbThumbs?.querySelectorAll<HTMLButtonElement>('.media-lightbox-thumb').forEach((t, i) => {
        t.classList.toggle('is-active', i === lbIndex);
      });
    };

    const openLightbox = (idx: number) => {
      if (!dialog || !lbImg) return;
      if (lbThumbs && !lbThumbs.childElementCount) {
        openers.forEach((btn, i) => {
          const thumb = document.createElement('button');
          thumb.type = 'button';
          thumb.className = 'media-lightbox-thumb';
          thumb.setAttribute('aria-label', btn.dataset.fullLabel ?? '');
          const img = document.createElement('img');
          img.src = btn.dataset.miniSrc ?? '';
          img.alt = '';
          img.loading = 'lazy';
          thumb.appendChild(img);
          thumb.addEventListener('click', () => showLightbox(i));
          lbThumbs.appendChild(thumb);
        });
      }
      showLightbox(idx);
      dialog.showModal();
    };

    openers.forEach((btn, i) => btn.addEventListener('click', () => openLightbox(i)));
    lbPrev?.addEventListener('click', () => showLightbox(lbIndex - 1));
    lbNext?.addEventListener('click', () => showLightbox(lbIndex + 1));
    lbClose?.addEventListener('click', () => dialog?.close());
    dialog?.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog?.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showLightbox(lbIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showLightbox(lbIndex + 1);
      }
    });

    if (reducedMotion) {
      openers.forEach((btn) => (btn.tabIndex = 0));
      return;
    }

    // ─── Active State Sync ───
    const setActive = (idx: number) => {
      if (idx === activeIndex && root.dataset.ready === 'true') return;
      root.dataset.ready = 'true';
      activeIndex = idx;
      plates.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      stories.forEach((s, i) => {
        const isActive = i === idx;
        s.classList.toggle('is-active', isActive);
        s.setAttribute('aria-hidden', String(!isActive));
      });
      openers.forEach((btn, i) => (btn.tabIndex = i === idx ? 0 : -1));
      if (currentEl) currentEl.textContent = codes[idx] ?? '01';
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx >= count - 1;
    };

    // ─── Continuous Inertial Dissolve & Glide Loop ───
    let target = 0;
    let current = 0;
    let lastTime = performance.now();
    let raf = 0;

    const readTarget = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      return clamp(-rect.top / scrollable, 0, 1) * (count - 1);
    };

    const render = () => {
      const dwell = 0.14;
      const fadeEnd = 0.47;
      const span = fadeEnd - dwell;

      plates.forEach((plate, i) => {
        const story = stories[i];
        const d = current - i;
        const absD = Math.abs(d);

        if (absD >= fadeEnd) {
          plate.style.opacity = '0';
          plate.style.visibility = 'hidden';
          if (story) {
            story.style.opacity = '0';
            story.style.visibility = 'hidden';
          }
          return;
        }

        plate.style.visibility = 'visible';
        if (story) story.style.visibility = 'visible';

        if (absD <= dwell) {
          plate.style.opacity = '1';
          plate.style.transform = 'translate3d(0, 0, 0) scale(1)';
          if (story) {
            story.style.opacity = '1';
            story.style.transform = 'translate3d(0, 0, 0)';
          }
          return;
        }

        const t = smooth((absD - dwell) / span); // 0 (at rest) -> 1 (fully gone)
        const opacity = 1 - t;
        const dir = d > 0 ? -1 : 1; // leaving moves gently up (-1), entering rises from below (+1)
        const plateY = dir * t * 1.35;
        const plateScale = 1 - t * 0.018;
        const storyY = dir * t * 1.1;

        plate.style.opacity = opacity.toFixed(3);
        plate.style.transform = `translate3d(0, ${plateY.toFixed(3)}rem, 0) scale(${plateScale.toFixed(4)})`;

        if (story) {
          story.style.opacity = opacity.toFixed(3);
          story.style.transform = `translate3d(0, ${storyY.toFixed(3)}rem, 0)`;
        }
      });

      const nearest = clamp(Math.round(current), 0, count - 1);
      setActive(nearest);

      if (progressLine) {
        const fill = (1 + current) / count;
        progressLine.style.transform = `scaleX(${fill.toFixed(4)})`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      current += (target - current) * Math.min(1, dt * 9.5);
      if (Math.abs(target - current) < 0.00035) current = target;

      render();
      raf = current === target ? 0 : window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readTarget();
      if (!raf) {
        lastTime = performance.now();
        raf = window.requestAnimationFrame(tick);
      }
    };

    const scrollToPhoto = (idx: number) => {
      const i = clamp(idx, 0, count - 1);
      const rect = track.getBoundingClientRect();
      const top = window.scrollY + rect.top;
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      window.scrollTo({
        top: Math.round(top + (i / (count - 1)) * scrollable),
        behavior: 'smooth',
      });
    };

    prevBtn?.addEventListener('click', () => scrollToPhoto(activeIndex - 1));
    nextBtn?.addEventListener('click', () => scrollToPhoto(activeIndex + 1));

    target = readTarget();
    current = target;
    render();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  });
}
