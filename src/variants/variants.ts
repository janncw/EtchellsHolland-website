// Behaviour for the design variations: menu toggles, slideshow, photo lightbox.

// ---------- menu ----------
const burger = document.querySelector<HTMLButtonElement>('.v-burger');
burger?.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open));
  document.documentElement.classList.toggle('v-nav-open', open);
});
document.querySelectorAll<HTMLButtonElement>('.v-subtoggle').forEach((btn) => {
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true')));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.documentElement.classList.contains('v-nav-open')) burger?.click();
});

// ---------- slideshow ----------
document.querySelectorAll<HTMLElement>('.v-slideshow').forEach((root) => {
  const slides: { large: string; small: string; caption: string }[] = JSON.parse(root.dataset.slides || '[]');
  const interval = Number(root.dataset.interval) || 5000;
  const layers = root.querySelectorAll<HTMLElement>('.v-layer');
  const credit = document.querySelector<HTMLElement>('.v-credit');
  const pick = (s: { large: string; small: string }) => (Math.max(root.clientWidth, root.clientHeight) * (window.devicePixelRatio || 1) > 1100 ? s.large : s.small);
  const load = (src: string) => new Promise<void>((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = src; });
  let index = 0;
  let front = 0;
  const show = (s: (typeof slides)[number]) => { if (credit) credit.textContent = s.caption.replace(/\s*\n\s*/g, ' · '); };
  const start = async () => {
    if (!slides.length) return;
    const first = pick(slides[index]);
    await load(first);
    layers[front].style.backgroundImage = `url("${first}")`;
    show(slides[index]);
    root.classList.add('is-ready');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || slides.length < 2) return;
    setInterval(async () => {
      index = (index + 1) % slides.length;
      const src = pick(slides[index]);
      await load(src);
      const back = 1 - front;
      layers[back].style.backgroundImage = `url("${src}")`;
      layers[back].classList.add('is-visible');
      layers[front].classList.remove('is-visible');
      front = back;
      show(slides[index]);
    }, interval);
  };
  start();
});

// ---------- lightbox ----------
const IMG = /\.(jpe?g|png|gif|webp)$/i;
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.v-body a')).filter(
  (a) => a.querySelector('img') && IMG.test(new URL(a.href, location.href).pathname),
);
if (links.length) {
  const box = document.createElement('div');
  box.className = 'v-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Foto');
  box.hidden = true;
  box.innerHTML = `
    <figure><img alt="" /><figcaption></figcaption></figure>
    <button type="button" class="lb-close" aria-label="Sluiten">×</button>
    <button type="button" class="lb-prev" aria-label="Vorige">‹</button>
    <button type="button" class="lb-next" aria-label="Volgende">›</button>`;
  document.body.appendChild(box);
  const img = box.querySelector('img')!;
  const cap = box.querySelector('figcaption')!;
  const prev = box.querySelector<HTMLButtonElement>('.lb-prev')!;
  const next = box.querySelector<HTMLButtonElement>('.lb-next')!;
  let i = 0;
  let lastFocus: HTMLElement | null = null;
  const show = (n: number) => {
    i = (n + links.length) % links.length;
    const a = links[i];
    img.src = a.href;
    img.alt = a.querySelector('img')?.alt || '';
    cap.textContent = `${a.title || a.closest('figure')?.querySelector('figcaption')?.textContent || ''}`;
    prev.hidden = next.hidden = links.length < 2;
  };
  const open = (n: number) => { lastFocus = document.activeElement as HTMLElement; show(n); box.hidden = false; document.documentElement.classList.add('v-lb-open'); box.querySelector<HTMLButtonElement>('.lb-close')!.focus(); };
  const close = () => { box.hidden = true; img.removeAttribute('src'); document.documentElement.classList.remove('v-lb-open'); lastFocus?.focus(); };
  links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); open(n); }));
  box.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('.lb-prev')) show(i - 1);
    else if (t.closest('.lb-next')) show(i + 1);
    else if (t.closest('.lb-close') || !t.closest('figure img')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  let x0: number | null = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
}
