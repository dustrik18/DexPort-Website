export function addShowcaseAccents(stage, image, signal) {
  if (!stage.dataset.focalRegions) return;
  const regions = JSON.parse(stage.dataset.focalRegions);
  const desktopMotion = matchMedia('(min-width: 56rem) and (prefers-reduced-motion: no-preference)');
  let layers = [];
  let assignedSource;

  function createLayer(region) {
    const [x, y, width, height] = region.map(value => value * 100);
    const layer = document.createElement('span');
    layer.className = 'shot-accent';
    layer.setAttribute('aria-hidden', 'true');
    Object.assign(layer.style, {
      left: x + '%', top: y + '%', width: width + '%', height: height + '%',
      backgroundSize: `${10000 / width}% ${10000 / height}%`,
      backgroundPosition: `${100 * x / (100 - width)}% ${100 * y / (100 - height)}%`,
    });
    return layer;
  }
  function syncSource() {
    const source = image.currentSrc;
    if (!layers.length || source === assignedSource) return;
    assignedSource = source;
    for (const layer of layers) layer.style.backgroundImage = source ? `url(${JSON.stringify(source)})` : '';
  }
  function syncLayers() {
    if (desktopMotion.matches) {
      if (layers.length) return;
      layers = regions.map(createLayer);
      syncSource();
      stage.append(...layers);
    } else {
      for (const layer of layers) layer.remove();
      layers = [];
      assignedSource = undefined;
    }
  }
  syncLayers();
  desktopMotion.addEventListener('change', syncLayers, { signal });
  image.addEventListener('load', syncSource, { signal });
}
