# DexPort website

DexPort is a Windows desktop app for preparing, scheduling and uploading YouTube Shorts. The promotional site uses semantic HTML, native CSS and vanilla JavaScript.

| Path | Purpose |
|---|---|
| `site/index.html`, `site/src/` | Page, branding derivatives, styles and motion |
| `site/showcases.json`, `site/update-screenshots.ps1` | Showcase configuration and local derivative generation |
| `assets/`, `.dexport-local-preview/` | Original images and private generated derivatives |
| `site/dist/` | Static production artifact |

Run these commands from `site/` with a Node version supported by the pinned Vite release.

| Command | Purpose |
|---|---|
| `npm install` | Resolve dependencies and create the lockfile on first setup. |
| `npm ci` | Install from the committed lockfile once it exists. |
| `npm run dev` | Start the loopback development preview at http://127.0.0.1:5173/. |
| `npm run build` | Generate the production site in `dist/`. |
| `npm run preview` | Serve the built site at http://127.0.0.1:4173/. |

Stage 2 includes the original DexPort branding as alpha PNG derivatives. Run the development preview at `http://127.0.0.1:5173/` to see the authentic Overview and Upload Queue derivatives. The screenshot files are kept in the workspace's `.dexport-local-preview/` directory, outside `site/`. They are served only at the allowlisted local routes during development. Keep that directory out of any shared or public artifact. Production builds show showcase copy without an image frame until a public capture is cleared.

The canonical Stitch reference, original PNGs, archives and project documents stay outside the site root. The Vite configuration disables automatic public-directory copying. Put only cleared derivatives in the production source tree, and only distribute audited files from `dist/`.

## Stage 1 verification

Node.js 26.7.0, npm 11.19.0 and Vite 8.4.0 were verified against the lockfile. The clean baseline production build contained only HTML, CSS and JavaScript. Source checks passed for the motto, CTA, workflow, internal anchors and navigation state. Vite started on loopback, but the verification environment could not connect to the server.

## Stage 2 asset checks

The wordmark and icon retain transparent PNG derivatives. Local app captures use 768, 1,120, 1,600 and 2,240 px JPEG derivatives. The image containers reserve the original aspect ratios. Overview and Upload Queue each have a dedicated section beneath the hero. Both screenshots are lazy-loaded in the local preview. Keep the dev server on the configured loopback host and port when previewing the private captures.

The supported codec tools in the execution environment produced PNG and JPEG. WebP and AVIF comparisons remain open. Public media upload, publication and deployment remain out of scope. A live browser connection is required to confirm responsive rendering, console output and layout shift measurements.

## Stage 5 typography

Inter Variable 4.1 is loaded from the typeface author's official CDN under the SIL Open Font License 1.1. The site uses a system sans stack if the font request fails. This is the sole third-party runtime resource. Local screenshot files and responsive derivatives remain outside the production artifact.

License and source: https://github.com/rsms/inter/blob/master/LICENSE.txt

## Screenshot showcases

See [SCREENSHOTS.md](../SCREENSHOTS.md) for edits, replacement, focal regions and content-bound public approval.

## Production security

See [DEPLOYMENT.md](../DEPLOYMENT.md) for GitHub and Cloudflare Pages setup, release checks and rollback.

### Release prerequisites

Confirm public screenshot approvals, production domain, static host, download destination (or approval to omit it), public social image and repository visibility. The current preview includes no download link. The static host serves only `site/dist/` over HTTPS and must support custom response headers.

After the domain and sharing image are approved, add an absolute HTTPS canonical link and matching `og:url` in `site/index.html`. Add `og:image`, `og:image:alt` and `twitter:image` using approved public branding and an absolute HTTPS image URL. Configure root-level `robots.txt` on the host with `User-agent: *`, the chosen indexing policy and a `Sitemap:` directive pointing to the absolute HTTPS sitemap URL. Serve `sitemap.xml` with a single `<url><loc>…</loc></url>` entry for the canonical homepage inside the sitemap namespace `http://www.sitemaps.org/schemas/sitemap/0.9`. Confirm both files resolve on the final host. Domain-dependent metadata and crawler files are intentionally pending.

### GitHub preparation

From the workspace root, after repository approval, run `git init -b main`, then `git status --short --ignored`. Stage explicit reviewed paths, inspect `git diff --cached --name-only` and `git diff --cached`, then make the initial local commit. Keep original captures, generated derivatives, source archives, secrets, local settings and dependencies out of the staged files. Confirm ownership and intended visibility before creating a remote or pushing. Only approved public content belongs in a published repository.

Publish only the generated `dist/` directory. Keep the workspace, source ZIPs, screenshot originals and replacement derivatives private. Never expose the Vite development server over a LAN, a tunnel or a reverse proxy. Local screenshot replacements remain private until a separate public asset approval and integration.

Configure these response headers on the eventual HTTPS production host. They target the current production asset set, including the existing Inter font served by `rsms.me`.

```http
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; img-src 'self'; font-src 'self' https://rsms.me; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
Referrer-Policy: no-referrer
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: DENY
```

These headers do not apply to the local Vite development preview. Production CSS and JavaScript are external same-origin files, and the SVG artwork has no inline scripts or styles. Validate the policy against the selected host and production build before enforcing it, including font delivery, inline SVG and animations. Recheck the policy if public screenshots or other third-party assets are introduced.

## Motion

### Stage 6B compatibility

The hero clips decorative overflow with a conventional fallback, and the scroll cue has a fixed inset fallback for browsers without small viewport units. The moving trail is enabled only when CSS motion paths are supported. The complete hero, screenshots and workflow remain available without that accent. Motion still checks system reduced motion and uses the existing single Intersection Observer when available.

Headless Edge passed overflow, logo presence, CTA height, FAQ state change and screenshot element checks in browser frames at 320, 375, 390, 430, 768, 844, 1024, 1280, 1366, 1440, 1920 and 2560 CSS pixels, including 844×390 landscape and 1280×550 short desktop. A separate Edge run verified decoded screenshots, nonempty alt text, visible programmatic focus and the reduced-motion override. Chrome and Brave failed to launch in the test environment. Firefox, Safari, physical touch, browser zoom, full keyboard order, screen readers and live animation playback remain open.

### Product showcase motion and highlights

Both screenshots use the same one-shot 950 ms viewport entrance after decoding. There is no separate scroll track. Reduced motion uses the flat screenshot immediately.

Use [SCREENSHOTS.md](../SCREENSHOTS.md) to configure future showcases and normalized focal regions.

The hero entrance begins after the wordmark decodes on each fresh load. The overlapping sequence runs for 1.93 seconds and keeps the Explore the app link available. Three short speed trails meet the authentic logo as its directional mask opens. A single highlight follows the left curve on desktop. Both showcases wait for their lazy-loaded screenshots to decode before observing them for a reveal. Reduced motion, unavailable screenshots, and unsupported reveal APIs retain a static presentation.

During browsing, each heading group, decoded screenshot, workflow step, FAQ question and closing group has its own viewport trigger. A reveal starts at 12% visibility and settles on exit. Each reveal can replay in either direction after it fully exits the viewport. Native disclosures still respond to direct interaction after their first entrance.
