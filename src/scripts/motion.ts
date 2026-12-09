// motion.ts - Animaciones del sitio con GSAP (ScrollTrigger + SplitText) y
// scroll suave con Lenis. Todo se controla con atributos en el HTML:
//
//   data-split[="load"]  Titular que aparece línea por línea (load = al cargar)
//   data-reveal          Aparece desde abajo; data-reveal="stagger" anima sus hijos
//   data-img-reveal      Imagen que se descubre con una máscara
//   data-parallax="0.15" Desplazamiento suave con el scroll
//   data-count           Contador numérico
//   data-words           Párrafo que se ilumina palabra por palabra con el scroll
//   data-marquee         Cinta horizontal continua
//   data-hscroll         Sección que se fija y desplaza su [data-hscroll-track] en horizontal
//   data-progress        Línea que se llena según el avance de su sección
//
// Con prefers-reduced-motion: reduce no se anima nada y todo queda visible.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = document) =>
  Array.from(scope.querySelectorAll<T & HTMLElement>(sel));

function showEverything() {
  all('[data-reveal], [data-split]').forEach((el) => el.classList.add('is-in'));
  root.classList.remove('motion');
}

function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const update = (y: number, dir: number) => {
    nav.classList.toggle('is-scrolled', y > 24);
    // Se oculta al bajar y reaparece al subir (solo cuando el menú está cerrado).
    const menuOpen = nav.classList.contains('is-open');
    nav.classList.toggle('is-hidden', !menuOpen && !reduce && dir > 0 && y > 400);
  };
  update(window.scrollY, 0);
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => update(self.scroll(), self.direction),
  });
}

function initLenis() {
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Enlaces internos (#seccion y /#seccion en la portada) con scroll suave.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname.replace(/\.html$/, '') !== location.pathname.replace(/\.html$/, '') || !url.hash) return;
    const target = document.querySelector(url.hash);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target as HTMLElement, { offset: -72 });
    history.pushState(null, '', url.hash);
  });
  return lenis;
}

function initSplits() {
  all('[data-split]').forEach((el) => {
    const onLoad = el.dataset.split === 'load';
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    el.classList.add('is-in');
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.09,
      delay: onLoad ? 0.25 : 0,
      scrollTrigger: onLoad ? undefined : { trigger: el, start: 'top 88%' },
    });
  });
}

function initReveals() {
  all('[data-reveal]').forEach((el) => {
    const targets = el.dataset.reveal === 'stagger' ? Array.from(el.children) : el;
    el.classList.add('is-in');
    gsap.from(targets, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.08,
      delay: el.dataset.revealDelay ? Number(el.dataset.revealDelay) : 0,
      scrollTrigger: el.dataset.revealDelay ? undefined : { trigger: el, start: 'top 90%' },
    });
  });
}

function initImages() {
  all('[data-img-reveal]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' });
    if (img) tl.from(img, { scale: 1.3, duration: 1.6, ease: 'expo.out' }, 0.1);
  });

  all('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 0.15) * 100;
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

function initCounters() {
  all('[data-count]').forEach((el) => {
    const end = Number(el.textContent?.replace(/\D/g, '') || 0);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => {
        el.textContent = String(Math.round(obj.v));
      },
    });
  });
}

function initWords() {
  all('[data-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words' });
    gsap.fromTo(
      split.words,
      { opacity: 0.18 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    );
  });
}

function initMarquee() {
  all('[data-marquee]').forEach((el) => {
    const track = el.firstElementChild as HTMLElement | null;
    if (!track) return;
    const tween = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    // La cinta acelera un poco con la velocidad del scroll.
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 400, 4);
        gsap.to(tween, { timeScale: 1 + v, duration: 0.3, overwrite: true });
        gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.3 });
      },
    });
  });
}

function initHorizontal(mm: gsap.MatchMedia) {
  mm.add('(min-width: 1024px)', () => {
    all('[data-hscroll]').forEach((section) => {
      const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
      if (!track) return;
      const distance = () => track.scrollWidth - track.clientWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
  });
}

function initProgress() {
  all('[data-progress]').forEach((el) => {
    gsap.fromTo(
      el,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top 65%', end: 'bottom 65%', scrub: true },
      },
    );
  });
}

function init() {
  (window as unknown as { __motion: boolean }).__motion = true;
  if (reduce) {
    showEverything();
    initNav();
    return;
  }
  const mm = gsap.matchMedia();
  initLenis();
  initNav();
  initSplits();
  initReveals();
  initImages();
  initCounters();
  initWords();
  initMarquee();
  initHorizontal(mm);
  initProgress();
  // Recalcula posiciones cuando terminan de cargar fuentes e imágenes.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

if (document.fonts && document.fonts.status !== 'loaded') {
  // Espera las fuentes para que SplitText corte las líneas correctas.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(init);
} else {
  init();
}
