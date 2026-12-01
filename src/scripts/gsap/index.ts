import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import type { SmoothScrollState } from '../lenis';

gsap.registerPlugin(ScrollTrigger, CustomEase);

let liveVelocity = 0;
let progressBarEl: HTMLElement | null = null;

export const updateScroll = (state?: SmoothScrollState): void => {
  ScrollTrigger.update();
  if (!state) return;
  liveVelocity = state.velocity;
  if (progressBarEl) {
    const clamped = Math.max(0, Math.min(1, state.progress));
    progressBarEl.style.transform = `scaleX(${clamped.toFixed(4)})`;
  }
};

/** Opt-in Awwwards motion choreography; all content stays visible without JS or under reduced motion. */
export function mountSectionAnimations(scope: HTMLElement): () => void {
  const tokens = getComputedStyle(document.documentElement);
  const duration = Number.parseFloat(tokens.getPropertyValue('--motion-duration-reveal')) || 0.32;
  const distance = tokens.getPropertyValue('--motion-distance-reveal').trim() || '1.25rem';
  const bezier = tokens.getPropertyValue('--motion-ease-reveal').trim();
  const curve = bezier.match(/cubic-bezier\(([^)]+)\)/)?.[1];
  const ease = curve ? CustomEase.create('keraboss-reveal', curve) : 'power3.out';
  const media = gsap.matchMedia();

  progressBarEl = scope.querySelector<HTMLElement>('[data-scroll-progress]');

  // A. Global Motion (all viewports, prefers-reduced-motion: no-preference)
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const cleanups: (() => void)[] = [];
    const context = gsap.context(() => {
      // 1. Hero kinetic masked entrance & scroll-out depth
      const heroLines = gsap.utils.toArray<HTMLElement>('[data-hero-line]', scope);
      if (heroLines.length) {
        gsap.from(heroLines, {
          yPercent: 108,
          duration: 0.95,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }
      const heroBar = scope.querySelector<HTMLElement>('[data-hero-line-bar]');
      if (heroBar) {
        gsap.from(heroBar, {
          scaleX: 0,
          duration: 0.85,
          delay: 0.35,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }
      const heroSection = scope.querySelector<HTMLElement>('[data-home-hero]');
      const heroMedia = scope.querySelector<HTMLElement>('[data-hero-media]');
      const heroOverlay = scope.querySelector<HTMLElement>('[data-hero-overlay]');
      if (heroSection && heroMedia) {
        gsap.to(heroMedia, {
          scale: 1.09,
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (heroSection && heroOverlay) {
        gsap.to(heroOverlay, {
          yPercent: -18,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Editorial section reveals (never leaves elements invisible on anchor jumps)
      gsap.utils.toArray<HTMLElement>('[data-reveal]', scope).forEach((element) => {
        gsap.from(element, {
          y: distance,
          duration: Math.max(duration, 0.55),
          ease,
          clearProps: 'transform',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });

      // 3. Word-by-word scrubbed editorial statement illumination (Cowboy / Apple style)
      const statementEl = scope.querySelector<HTMLElement>('[data-statement-reveal]');
      const words = statementEl
        ? gsap.utils.toArray<HTMLElement>('.statement-word', statementEl)
        : [];
      if (statementEl && words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: statementEl,
              start: 'top 84%',
              end: 'top 28%',
              scrub: 0.45,
            },
          },
        );
      }

      // 4. Velocity-reactive Highway-Yellow Marquee
      const marquee = scope.querySelector<HTMLElement>('[data-velocity-marquee]');
      if (marquee) {
        marquee.dataset.jsDriven = 'true';
        let offset = 0;
        let dampedVel = 0;
        const tickMarquee = (_time: number, deltaMs: number) => {
          const dt = Math.min(deltaMs, 50) / 1000;
          dampedVel += (liveVelocity - dampedVel) * 0.08;
          // Base steady leftward cruise (-1.8%/s) + scroll velocity impulse (reverses on scroll-up)
          const speed = -1.9 - Math.max(-18, Math.min(18, dampedVel * 0.16));
          offset += speed * dt;
          if (offset <= -50) offset += 50;
          if (offset > 0) offset -= 50;
          marquee.style.transform = `translate3d(${offset.toFixed(3)}%, 0, 0)`;
          liveVelocity *= 0.92;
        };
        gsap.ticker.add(tickMarquee);
        cleanups.push(() => {
          gsap.ticker.remove(tickMarquee);
          delete marquee.dataset.jsDriven;
          marquee.style.transform = '';
        });
      }

      // 5. Key Specs hairline bar stagger + numeric counter roll-up
      const specsStrip = scope.querySelector<HTMLElement>('[data-specs-strip]');
      if (specsStrip) {
        const bars = gsap.utils.toArray<HTMLElement>('[data-spec-bar]', specsStrip);
        if (bars.length) {
          gsap.from(bars, {
            scaleY: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: specsStrip, start: 'top 86%', once: true },
          });
        }
        gsap.utils.toArray<HTMLElement>('[data-counter-target]', specsStrip).forEach((el) => {
          const target = Number(el.dataset.counterTarget);
          const loc = el.dataset.counterLocale || 'el-GR';
          if (!Number.isFinite(target) || target <= 0) return;
          const counter = { val: 0 };
          const fmt = new Intl.NumberFormat(loc, { maximumFractionDigits: 0 });
          gsap.to(counter, {
            val: target,
            duration: 0.95,
            ease: 'power2.out',
            scrollTrigger: { trigger: specsStrip, start: 'top 86%', once: true },
            onUpdate: () => {
              el.textContent = fmt.format(Math.round(counter.val));
            },
          });
        });
      }

      // 6. Curtain Clip-Path image reveals + inner de-zoom (Awwwards editorial signature)
      gsap.utils.toArray<HTMLElement>('[data-curtain-reveal]', scope).forEach((box) => {
        const img = box.querySelector<HTMLElement>('img');
        gsap.fromTo(
          box,
          { clipPath: 'inset(12% 0% 0% 0% round 0.5rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0.5rem)',
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: box, start: 'top 88%', once: true },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: { trigger: box, start: 'top 88%', once: true },
            },
          );
        }
      });

      // 7. Weighted parallax on closing full-bleed action shot
      gsap.utils.toArray<HTMLElement>('[data-parallax-media] img', scope).forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.03,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      // 8. Giant Footer KERABOSS wordmark curtain rise (ends fully uncropped at yPercent: 0)
      const footerWordmark = scope.querySelector<HTMLElement>('[data-footer-wordmark]');
      if (footerWordmark) {
        gsap.fromTo(
          footerWordmark,
          { yPercent: 28 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footerWordmark.parentElement,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.4,
            },
          },
        );
      }
    }, scope);

    return () => {
      cleanups.forEach((fn) => fn());
      context.revert();
    };
  });

  // B. Magnetic Pill CTAs (fine-pointer desktop hover only)
  media.add(
    '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
    () => {
      const cleanups: (() => void)[] = [];
      gsap.utils.toArray<HTMLElement>('[data-magnetic]', scope).forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
          xTo(Math.max(-8, Math.min(8, dx)));
          yTo(Math.max(-6, Math.min(6, dy)));
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
          gsap.set(el, { clearProps: 'x,y' });
        });
      });
      return () => cleanups.forEach((fn) => fn());
    },
  );

  return () => {
    progressBarEl = null;
    media.revert();
  };
}
