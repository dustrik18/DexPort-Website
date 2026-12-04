import { addShowcaseAccents } from './showcase-accents.js';

export function setupMotion() {
  const root = document.documentElement;
  if (root.hasAttribute('data-motion-ready')) return;
  root.dataset.motionReady = '';
  const hero = document.querySelector('.hero-area');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  const scenes = new Set(document.querySelectorAll('[data-motion-scene]'));
  const revealed = new Set();
  const playing = new Map();
  const journey = document.querySelector('.journey');
  let openingTimer;

  function settleOpening() {
    clearTimeout(openingTimer);
    delete hero.dataset.opening;
    observer?.unobserve(hero);
  }

  async function startOpening() {
    const logo = hero.querySelector('.hero-wordmark');
    if (reduced.matches || !logo.decode) return;
    try { await logo.decode(); } catch { return; }
    if (signal.aborted || reduced.matches || document.hidden || hero.getBoundingClientRect().bottom <= 0) return;
    hero.dataset.opening = '';
    observer?.observe(hero);
    openingTimer = setTimeout(settleOpening, 2000);
  }

  function finish(scene) {
    clearTimeout(playing.get(scene));
    playing.delete(scene);
    delete scene.dataset.scenePlaying;
  }

  function canObserve() {
    return observer && !document.hidden && !reduced.matches;
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (target === hero) {
        if (!isIntersecting) settleOpening();
        continue;
      }
      if (!canObserve() || !scenes.has(target)) continue;
      if (!isIntersecting) {
        if (playing.has(target)) finish(target);
        revealed.delete(target);
        continue;
      }
      if (intersectionRatio < .12 || revealed.has(target)) continue;

      revealed.add(target);
      target.dataset.scenePlaying = '';
      const duration = target === journey ? 2200 : target.hasAttribute('data-product-reveal') ? 1750 : 720;
      playing.set(target, setTimeout(() => finish(target), duration));
    }
  }, { threshold: [0, .12] }) : undefined;

  if (observer) {
    for (const stage of document.querySelectorAll('[data-product-reveal]')) {
      const image = stage.querySelector('.app-screenshot');
      scenes.delete(stage);
      if (!image) continue;
      async function observeDecoded() {
        try { await image.decode?.(); } catch { return; }
        if (signal.aborted || !image.naturalWidth) return;
        addShowcaseAccents(stage, image, signal);
        scenes.add(stage);
        if (canObserve()) observer.observe(stage);
      }
      if (image.complete && image.naturalWidth) observeDecoded();
      else image.addEventListener('load', observeDecoded, { once: true, signal });
    }
  }

  function suspend() {
    root.dataset.motionPaused = '';
    settleOpening();
    for (const scene of playing.keys()) finish(scene);
    observer?.disconnect();
  }

  function sync() {
    if (document.hidden || reduced.matches) {
      suspend();
      return;
    }
    delete root.dataset.motionPaused;
    if (observer) {
      for (const scene of scenes) observer.observe(scene);
    }
  }

  reduced.addEventListener('change', sync, { signal });
  document.addEventListener('visibilitychange', sync, { signal });
  window.addEventListener('pageshow', event => {
    if (event.persisted) sync();
  }, { signal });
  window.addEventListener('pagehide', event => {
    suspend();
    if (!event.persisted) lifecycle.abort();
  }, { signal });
  sync();
  startOpening();
}
