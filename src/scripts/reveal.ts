import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Content is visible by default; motion is added only for visitors who allow it.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.hero .intro', { opacity: 0, y: 20, duration: 0.7, stagger: 0.25, ease: 'power2.out' });

  document.fonts.ready.then(() => {
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'line',
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split.lines, {
            yPercent: 100, duration: 0.7, stagger: 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }),
      });
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      opacity: 0, y: 32, duration: 0.7, ease: 'power2.out', clearProps: 'all',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('.timeline').forEach((timeline) => {
    gsap.from(timeline.querySelector('.timeline-line'), {
      scaleY: 0, ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 75%', end: 'bottom 75%', scrub: true },
    });
  });

  // Each memory card arrives in its own way.
  const entrances: Record<string, gsap.TweenVars> = {
    // falls from above and bounces into place
    drop: { y: -180, opacity: 0, duration: 1.1, ease: 'bounce.out' },
    // swings like a photo pinned at the top
    swing: { rotation: -45, opacity: 0, transformOrigin: 'top center', duration: 1.6, ease: 'elastic.out(1, 0.35)' },
    // turns over from its back
    flip: { rotationY: -180, transformPerspective: 700, opacity: 0, duration: 1.1, ease: 'power2.inOut' },
    // develops like an instant photo
    develop: { scale: 1.15, opacity: 0, filter: 'blur(14px) brightness(2)', duration: 1.6, ease: 'power1.out' },
  };

  gsap.utils.toArray<HTMLElement>('[data-memory]').forEach((el) => {
    gsap.from(el, {
      ...entrances[el.dataset.memory!],
      clearProps: 'all',
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    });
  });
});
