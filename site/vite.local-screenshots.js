import { lstatSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const prefix = '/__dexport-local/';
const sizes = '(max-width: 47.99rem) calc(100vw - 2 * clamp(1rem, 4vw, 3rem)), min(80.96rem, calc(92vw - 1.84 * clamp(1rem, 4vw, 3rem)))';
const hash = data => createHash('sha256').update(data).digest('hex');
const sha = /^[a-f0-9]{64}$/;
const safeId = /^[a-z][a-z0-9-]{0,47}$/;
const safePng = /^[a-zA-Z0-9][a-zA-Z0-9_-]*[.]png$/i;
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function readFile(url) {
  if (!lstatSync(url).isFile()) throw new Error('Expected a regular file');
  return readFileSync(url);
}

export function validateShowcases(input) {
  const entries = [];
  const seen = new Set();
  for (const row of Array.isArray(input) ? input : []) {
    if (!row || typeof row.id !== 'string' || !safeId.test(row.id) || seen.has(row.id)
        || ['showcase', 'main', 'workflow', 'faq', 'closing'].includes(row.id)
        || typeof row.filename !== 'string' || !safePng.test(row.filename)
        || !['label', 'headline', 'description', 'alt'].every(key => typeof row[key] === 'string' && row[key].trim())
        || !Number.isFinite(row.order) || typeof row.enabled !== 'boolean') {
      console.warn('[DexPort] Ignoring invalid or duplicate showcase configuration.');
      continue;
    }
    seen.add(row.id);
    const validRegion = r => Array.isArray(r) && r.length === 4 && r.every(Number.isFinite)
      && r[0] >= 0 && r[1] >= 0 && r[2] > 0 && r[3] > 0 && r[2] < 1 && r[3] < 1
      && r[0] + r[2] <= 1 && r[1] + r[3] <= 1;
    const regions = Array.isArray(row.focalRegions) && row.focalRegions.length <= 3
      && row.focalRegions.every(validRegion) ? row.focalRegions : [];
    if (row.enabled) entries.push({ ...row, regions,
      alignment: ['left', 'right', 'center'].includes(row.alignment) ? row.alignment : 'left',
      animation: ['lift', 'sweep'].includes(row.animation) ? row.animation : 'standard',
    });
  }
  return entries.sort((a, b) => a.order - b.order);
}

export function loadShowcaseAsset(row, workspace, publicBuild) {
  if (publicBuild && row.visibility !== 'public') return;
  try {
    const original = readFile(new URL('assets/' + row.filename, workspace));
    const sourceHash = hash(original);
    if (original.length < 24 || original.toString('hex', 0, 8) !== '89504e470d0a1a0a'
        || original.toString('ascii', 12, 16) !== 'IHDR') return;
    const width = original.readUInt32BE(16);
    const height = original.readUInt32BE(20);
    if (!width || !height) return;
    const cache = new URL('.dexport-local-preview/', workspace);
    if (!lstatSync(cache).isDirectory()) return;
    const index = readFile(new URL(row.id + '.json', cache));
    if (publicBuild && (row.approvedSourceSha256 !== sourceHash
        || row.approvedManifestSha256 !== hash(index))) return;
    const manifest = JSON.parse(index);
    if (manifest.sourceSha256 !== sourceHash || manifest.encoder !== 1) return;
    const variants = [...new Set([768, 1120, 1600, 2240].map(size => Math.min(size, width)))].map(size => {
      const name = row.id + '-' + size + '.jpg';
      const url = new URL(name, cache);
      const bytes = readFile(url);
      const digest = manifest.derivatives?.[name];
      if (typeof digest !== 'string' || !sha.test(digest) || hash(bytes) !== digest
          || bytes[0] !== 255 || bytes[1] !== 216) throw new Error('Invalid derivative');
      return { name, size, bytes, digest };
    });
    const regions = row.focalSha256 === sourceHash && row.animation !== 'standard' ? row.regions : [];
    return { width, height, variants, regions };
  } catch { return undefined; }
}

export function localScreenshots() {
  const routes = new Map();
  const workspace = new URL('../', import.meta.url);
  let entries = [];
  let local = false;
  let building = false;
  let base = '/';
  return {
    name: 'dexport-showcases',
    apply(config, { command, isPreview }) {
      return command === 'build' || (command === 'serve' && !isPreview && config.server?.host === '127.0.0.1');
    },
    configResolved(config) {
      building = config.command === 'build';
      local = !building && config.server.host === '127.0.0.1';
      base = config.base === './' ? './' : config.base;
      entries = validateShowcases(JSON.parse(readFileSync(new URL('./showcases.json', import.meta.url), 'utf8')))
        .map(row => ({ row, asset: loadShowcaseAsset(row, workspace, building) }));
      if (local) for (const { asset } of entries) for (const item of asset?.variants ?? []) {
        routes.set(prefix + item.name, item.bytes);
      }
    },
    buildStart() {
      if (!building) return;
      for (const { asset } of entries) for (const item of asset?.variants ?? []) {
        item.publicName = 'assets/showcases/' + item.digest.slice(0, 16) + '-' + item.name;
        this.emitFile({ type: 'asset', fileName: item.publicName, source: item.bytes });
      }
    },
    configureServer(server) {
      if (!local) return;
      server.middlewares.use((request, response, next) => {
        if (!request.url?.startsWith(prefix)) return next();

        const bytes = routes.get(request.url);
        const authority = `127.0.0.1:${server.config.server.port}`;
        const localRequest = request.socket.remoteAddress === '127.0.0.1'
          && request.headers.host === authority;
        const sameOrigin = (!request.headers.origin || request.headers.origin === `http://${authority}`)
          && (!request.headers['sec-fetch-site']
            || ['same-origin', 'none'].includes(request.headers['sec-fetch-site']));
        if (!bytes || !localRequest || !sameOrigin || !['GET', 'HEAD'].includes(request.method)) {
          response.writeHead(404).end();
          return;
        }

        response.writeHead(200, {
          'Content-Type': 'image/jpeg',
          'Content-Length': bytes.length,
          'X-Content-Type-Options': 'nosniff',
          'Cross-Origin-Resource-Policy': 'same-origin',
          'Cache-Control': 'no-store',
        });
        response.end(request.method === 'HEAD' ? undefined : bytes);
      });
    },
    transformIndexHtml(html) {
      const sections = entries.map(({ row, asset }) => {
        const { id, alignment } = row;
        const label = escape(row.label);
        const animation = asset?.regions.length ? row.animation : 'standard';
        const fallbackClass = id === 'overview' ? ' showcase-overview' : id === 'upload-queue' ? ' showcase-queue' : '';
        const imageUrl = item => building ? base + item.publicName : prefix + item.name;
        const image = asset ? `<img class="app-screenshot" src="${escape(imageUrl(asset.variants[Math.min(1, asset.variants.length - 1)]))}" srcset="${escape(asset.variants.map(item => imageUrl(item) + ' ' + item.size + 'w').join(', '))}" sizes="${sizes}" width="${asset.width}" height="${asset.height}" alt="${escape(row.alt)}" loading="lazy" fetchpriority="auto" decoding="async">` : '';
        const focal = asset?.regions.length ? ` data-focal-regions="${escape(JSON.stringify(asset.regions))}"` : '';
        return `<section class="shell showcase showcase-${alignment} showcase-${animation}${fallbackClass}" id="product-${id}" aria-labelledby="title-${id}">
          <div class="showcase-inner">
            <div class="section-heading showcase-heading" data-motion-scene>
              <p class="showcase-label">${label}</p>
              <h2 id="title-${id}" tabindex="-1"><span>${escape(row.headline)}</span></h2>
              <p>${escape(row.description)}</p>
            </div>
            ${building && !asset ? '' : `<figure class="product-shot" data-view="${id}">
              <div class="shot-stage" data-motion-scene data-product-reveal${focal}>${image}
                <div class="shot-fallback"><strong>${label}</strong><p>Screenshot unavailable in this build.</p></div>
              </div>
            </figure>`}
          </div>
        </section>`;
      }).join('\n');
      return html.replace('<!-- dexport-showcases -->', () => sections);
    },
  };
}
