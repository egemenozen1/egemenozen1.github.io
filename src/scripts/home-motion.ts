import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// The three plates slide past the lens: the work section pins and the plate track moves sideways.
// Wide screens with motion only; otherwise the plates stay a vertical stack.
export function animateGallery(section: HTMLElement) {
  const media = gsap.matchMedia();
  media.add('(min-width: 1001px) and (prefers-reduced-motion: no-preference)', () => {
    const pin = section.querySelector<HTMLElement>('[data-work-pin]');
    const track = section.querySelector<HTMLElement>('[data-track]');
    const count = section.querySelector('[data-plate-count]');
    const bar = section.querySelector<HTMLElement>('[data-plate-bar]');
    if (!pin || !track) return;
    const plates = [...track.querySelectorAll<HTMLElement>('[data-pcard]')];
    section.classList.add('is-gallery');
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: (self) => {
          const index = Math.min(plates.length - 1, Math.round(self.progress * (plates.length - 1)));
          if (count) count.textContent = `Plate 0${index + 1} / 0${plates.length}`;
          if (bar) bar.style.transform = `scaleX(${self.progress.toFixed(3)})`;
        },
      },
    });
    // Each plate comes into focus as it reaches the centre of the frame.
    plates.forEach((plate) => {
      gsap.fromTo(plate, { opacity: 0.35, filter: 'blur(3px)' }, {
        opacity: 1, filter: 'blur(0px)', ease: 'none',
        scrollTrigger: { trigger: plate, containerAnimation: tween, start: 'left 85%', end: 'left 35%', scrub: true },
      });
    });
    ScrollTrigger.refresh();
    return () => { section.classList.remove('is-gallery'); };
  });
}
