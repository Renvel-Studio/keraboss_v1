import Lenis from 'lenis';

export interface SmoothScrollState {
  scroll: number;
  limit: number;
  velocity: number;
  progress: number;
}

export function mountSmoothScroll(onScroll?: (state: SmoothScrollState) => void): () => void {
  const lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.15,
    smoothWheel: true,
    anchors: true,
  });

  const handleScroll = (instance: Lenis) => {
    onScroll?.({
      scroll: instance.scroll,
      limit: instance.limit,
      velocity: instance.velocity,
      progress: instance.progress,
    });
  };

  lenis.on('scroll', handleScroll);

  let frame = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    frame = window.requestAnimationFrame(raf);
  };
  frame = window.requestAnimationFrame(raf);

  return () => {
    window.cancelAnimationFrame(frame);
    lenis.off('scroll', handleScroll);
    lenis.destroy();
  };
}
