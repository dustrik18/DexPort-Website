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
