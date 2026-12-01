/** Libraries download only when the current page opts into motion. */
export function mountMotion(): () => void {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dispose: (() => void)[] = [];
  let revision = 0;
  const cleanup = () => {
    revision += 1;
    dispose.forEach((stop) => stop());
    dispose = [];
  };
  const start = async () => {
    cleanup();
    if (preference.matches) return;
    const currentRevision = revision;
    const hasMotion = Boolean(
      document.querySelector(
        '[data-reveal], [data-curtain-reveal], [data-assembly-stage], [data-footer-wordmark], [data-hero-line], [data-magnetic]',
      ),
    );
    const smooth = document.body.hasAttribute('data-smooth-scroll');
    if (!hasMotion && !smooth) return;
    const animations = await import('./gsap');
    if (currentRevision !== revision) return;
    if (hasMotion) dispose.push(animations.mountSectionAnimations(document.body));
    if (smooth) {
      const { mountSmoothScroll } = await import('./lenis');
      if (currentRevision !== revision) return;
      dispose.push(
        mountSmoothScroll((state) => {
          animations.updateScroll(state);
        }),
      );
    }
  };
  const refresh = () => {
    void start().catch((error: unknown) => console.error('Motion setup failed:', error));
  };
  preference.addEventListener('change', refresh);
  window.addEventListener('pagehide', cleanup);
  const restore = (event: PageTransitionEvent) => {
    if (event.persisted) refresh();
  };
  window.addEventListener('pageshow', restore);
  refresh();
  return () => {
    cleanup();
    preference.removeEventListener('change', refresh);
    window.removeEventListener('pagehide', cleanup);
    window.removeEventListener('pageshow', restore);
  };
}
