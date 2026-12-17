// The plates slide past the lens. Layout lives in CSS (a sticky frame inside a scroller whose height
// equals the sideways travel), so this only maps scroll progress to a transform: no pinning, no reflow.
export function animateGallery(section: HTMLElement) {
  const scroller = section.querySelector<HTMLElement>('[data-work-scroller]');
  const track = section.querySelector<HTMLElement>('[data-track]');
  const count = section.querySelector('[data-plate-count]');
  const bar = section.querySelector<HTMLElement>('[data-plate-bar]');
  if (!scroller || !track) return;
  const plates = [...track.querySelectorAll<HTMLElement>('[data-pcard]')];
  const query = matchMedia('(min-width: 1001px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
  const rail = section.querySelector<HTMLElement>('.work-rail');
  let top = 0, travel = 0, distance = 0, frame = 0, shown = -1;

  // A plate taller than the pinned frame would be cut off with no way to reach the rest: stack the plates instead.
  const fit = () => {
    section.classList.remove('no-gallery');
    if (!query.matches || !rail) return;
    const need = rail.offsetHeight + parseFloat(getComputedStyle(rail).marginBottom) + track.offsetHeight;
    section.classList.toggle('no-gallery', need > innerHeight);
  };
  const active = () => query.matches && !section.classList.contains('no-gallery');

  const measure = () => {
    fit();
    top = scroller.getBoundingClientRect().top + scrollY;
    travel = Math.max(1, scroller.offsetHeight - innerHeight);
    distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
  };
  const render = () => {
    frame = 0;
    if (!active()) {
      track.style.transform = '';
      for (const plate of plates) plate.style.opacity = '';
      return;
    }
    const progress = Math.min(1, Math.max(0, (scrollY - top) / travel));
    track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px, 0, 0)`;
    if (bar) bar.style.transform = `scaleX(${progress.toFixed(3)})`;
    const index = Math.min(plates.length - 1, Math.round(progress * (plates.length - 1)));
    if (index !== shown && count) { shown = index; count.textContent = `Plate 0${index + 1} / 0${plates.length}`; }
    // Plates come into focus as they reach the middle of the frame.
    const mid = innerWidth / 2, shift = progress * distance;
    for (const plate of plates) {
      const off = Math.min(1, Math.abs(plate.offsetLeft + plate.offsetWidth / 2 - shift - mid) / innerWidth);
      plate.style.opacity = (1 - off * 0.7).toFixed(3);
    }
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(render); };
  const refresh = () => { measure(); request(); };

  // Keyboard focus on a plate that is off to the side moves the page to where that plate is in view.
  const reveal = (element: Element | null) => {
    const plate = element?.closest<HTMLElement>('[data-pcard]');
    if (!plate || !element?.matches(':focus-visible') || !active() || !distance) return;
    const progress = Math.min(1, Math.max(0, (plate.offsetLeft + plate.offsetWidth / 2 - innerWidth / 2) / distance));
    requestAnimationFrame(() => scrollTo({ top: top + progress * travel, behavior: 'instant' }));
  };
  track.addEventListener('focusin', (event) => reveal(event.target as Element));

  section.classList.add('is-gallery');
  refresh();
  reveal(document.activeElement);
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', refresh);
  addEventListener('load', refresh, { once: true });
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(document.body);
  query.addEventListener('change', refresh);
}
