# DexPort deployment

Stage 7A prepares a static build for GitHub and Cloudflare Pages. All application captures are private. The production page shows the showcase copy without reserving a screenshot frame. Local preview retains the screenshots and cinematic accents.

## Build and review locally

```powershell
Set-Location 'D:\DexPort Website\site'
npm.cmd ci
npm.cmd run build
npm.cmd run preview
```

Open <http://127.0.0.1:4173/>. Verify that `dist/` contains the generated HTML, fingerprinted assets, and `_headers`. Vite preview is a static build check. Verify Cloudflare's response headers separately after an authorized deployment.

To review private captures locally, use `npm.cmd run update-screenshots` and `npm.cmd run dev`, then open <http://127.0.0.1:5173/>.

## GitHub setup after approval

Choose repository visibility first. From the workspace root, initialize a local repository if needed, stage only intended source files, and review the staged files.

```powershell
Set-Location 'D:\DexPort Website'
git init -b main
git add -- .gitignore AGENTS.md DESIGN.md MOTION.md PRODUCT.md ROADMAP.md SCREENSHOTS.md DEPLOYMENT.md site
git status --short --ignored
git diff --cached --name-only
git diff --cached
git commit -m "Prepare DexPort website for Cloudflare Pages"
```

Confirm that captures, originals, local derivatives, credentials, environment files, archives, dependency folders and build outputs are absent from staged files. Ignore rules cannot untrack files already tracked. After explicit approval, create an empty GitHub repository with the agreed visibility, then connect and push:

```powershell
git remote add origin '<approved GitHub repository URL>'
git push -u origin main
```

## Cloudflare Pages Free setup after approval

In Cloudflare, open **Workers & Pages**, create a **Pages** project using **Connect to Git**, and authorize access to the selected repository only. Creating the project can trigger the first deployment, so do this after approval.

| Setting | Value |
|---|---|
| Plan | Free |
| Production branch | `main` |
| Root directory | `site` |
| Framework preset | Vite if offered, otherwise None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Build runtime | Set `NODE_VERSION` to the exact current patched Node 22 LTS version at deployment time. Vite requires Node 22.12 or newer on this line. |

The website needs no Pages Functions, bindings or application credentials. Asset URLs are root-relative and the site is intended to run at the origin root. Cloudflare Pages applies the emitted `dist/_headers` to static responses. HTML is configured to revalidate and fingerprinted assets can be cached for one year. Avoid adding zone cache rules that override these distinctions.

See the official [Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/), [build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/), [custom headers](https://developers.cloudflare.com/pages/configuration/headers/) and [plan limits](https://developers.cloudflare.com/pages/platform/limits/).

## Domain, previews and rollout

Start with the assigned HTTPS Pages address after authorization. Once a custom domain is approved, add it through the project's **Custom domains** settings and follow Cloudflare's DNS instructions. Verify certificate activation and redirects before updating the canonical URL, Open Graph metadata, robots policy and sitemap. See [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

Use preview branches for review. Treat preview URLs as public unless access has been explicitly restricted. Merge to the production branch after approval. Verify desktop and mobile rendering, response headers, asset caching, and absence of local screenshot endpoints on the resulting production URL.

For rollback, open the Pages project's **Deployments** list, select a previously successful production deployment, and choose **Rollback to this deployment**. Verify the resulting URL. Revert or fix the Git change before the next production build. If a rollback is needed after accidental asset disclosure, remove the affected deployment and confirm the assets are no longer reachable. See [Cloudflare Pages rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/).

## Public screenshot release

Follow [SCREENSHOTS.md](SCREENSHOTS.md) to replace images, regenerate derivatives and approve the reviewed source and manifest hashes. The default Git build has no originals or derivatives. Before enabling public captures via Git-based Pages builds, agree on a reviewed way to provide only the approved source, manifest and JPEGs to the build. Never add the private directories wholesale. File replacement or derivative changes invalidate prior approval.

## Final pre-launch checklist

- Confirm the GitHub repository visibility, Cloudflare project settings and explicit publishing approval.
- Decide whether to launch without public captures, a download link or a sharing image, or supply and approve each asset.
- Resolve the outstanding registry audit and review any applicable findings. Confirm the selected host actually sends the required HTTPS, security and cache headers.
- Confirm desktop and mobile behavior, reduced motion, and native scrolling on the deployed candidate. Check the actual asset list for private data and verify the production route rejects screenshot image delivery.
- Verify the canonical URL, robots policy and sitemap when the final domain is chosen. Keep the reviewed prior release available for rollback.
