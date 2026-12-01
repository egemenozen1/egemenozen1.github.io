// The three plates slide past the lens. Layout lives in CSS (a sticky frame inside a scroller whose height
// equals the sideways travel), so this only maps scroll progress to a transform: no pinning, no reflow.
export function animateGallery(section: HTMLElement) {
  const scroller = section.querySelector<HTMLElement>('[data-work-scroller]');
  const track = section.querySelector<HTMLElement>('[data-track]');
  const count = section.querySelector('[data-plate-count]');
  const bar = section.querySelector<HTMLElement>('[data-plate-bar]');
  if (!scroller || !track) return;
  const plates = [...track.querySelectorAll<HTMLElement>('[data-pcard]')];
  const query = matchMedia('(min-width: 1001px) and (prefers-reduced-motion: no-preference)');
  let top = 0, travel = 0, distance = 0, frame = 0, shown = -1;

  const measure = () => {
    top = scroller.getBoundingClientRect().top + scrollY;
    travel = Math.max(1, scroller.offsetHeight - innerHeight);
    distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
  };
  const render = () => {
    frame = 0;
    if (!query.matches) { track.style.transform = ''; return; }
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

  section.classList.add('is-gallery');
  refresh();
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', refresh);
  addEventListener('load', refresh, { once: true });
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(document.body);
  query.addEventListener('change', () => {
    if (!query.matches) for (const plate of plates) plate.style.opacity = '';
    refresh();
  });
}
