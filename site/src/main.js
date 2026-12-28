import { setupMotion } from './motion.js';
import { setupDownloadModal } from './download-modal.js';
for (const image of document.querySelectorAll('.app-screenshot')) {
  const showFallback = () => { image.hidden = true; };
  image.addEventListener('error', showFallback);
  image.addEventListener('load', () => { image.hidden = false; });
  if (image.complete && image.currentSrc && !image.naturalWidth) showFallback();
}
setupMotion();
setupDownloadModal();

const lightbox = document.getElementById('dxp-lightbox');
const lightboxImg = document.getElementById('dxp-lightbox-img');
if (lightbox && lightboxImg) {
  let lastTrigger = null;
  const closeLightbox = () => {
    if (lightbox.open) lightbox.close();
    document.documentElement.classList.remove('dxp-lightbox-open');
    lastTrigger?.focus?.();
    lastTrigger = null;
  };
  lightbox.addEventListener('close', () => {
    document.documentElement.classList.remove('dxp-lightbox-open');
    lastTrigger?.focus?.();
    lastTrigger = null;
  });
  for (const btn of document.querySelectorAll('[data-zoom-trigger]')) {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      if (!img) return;
      lastTrigger = btn;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      document.documentElement.classList.add('dxp-lightbox-open');
      lightbox.showModal();
    });
  }
  lightbox.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', ev => {
    if (ev.target === lightbox || ev.target.classList.contains('dxp-lightbox-inner')) closeLightbox();
  });
}
