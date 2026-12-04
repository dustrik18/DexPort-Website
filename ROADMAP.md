# DexPort production architecture and implementation roadmap

Stage 0E · Architecture recommendation and approval checkpoint

## 1. Decisions and delivery boundary

**Approved.** Keep the exact motto “Your content, on autopilot!” and make **Explore the app** a real link to the on-page product showcase. Use **Prepare → Schedule → Publish** as the initial public workflow. Keep the five-step version as a candidate pending product verification. Withhold download and GitHub links until the respective destinations are confirmed. Keep unverified pricing, licensing, release versions and system requirements out of public copy. The original Overview and Upload Queue captures may be used locally. Public screenshot clearance is mandatory before deployment. Stage 0C and 0D motion approvals remain in effect.

**Recommended for approval.** Build a static single-page site with Vite, semantic HTML, native CSS and modular vanilla JavaScript. Use CSS keyframes and transitions, Intersection Observer and inline SVG for the approved motion baseline. Keep the website independent of the desktop app. No routing framework, server runtime, login, API credentials or analytics are needed for initial scope. Decide on optional libraries only when a specific scene or test demonstrates a need. The architecture, directory names and budgets below are proposals. Stages 1–8 are future work. Authorization for Stage 1 permits the scoped local foundation only.

## 2. Selected architecture and alternatives

| Technology | Recommendation and trade-off |
|---|---|
| Vite | Use as a development and build dependency for an isolated site root, local loopback preview, asset bundling and a repeatable static build. A no-build page would have fewer tools. Vite earns its place once responsive assets, modular code and release checks need one repeatable pipeline. Check the Node/npm pair against the selected Vite release and pin dependency resolution with a lockfile during Stage 1. |
| Semantic HTML5 | Render one real document with landmarks, headings, links, captions, native FAQ disclosures and a static showcase fallback. JS enhances the document. Content is available on first paint and with JS unavailable. Avoid runtime templates for static copy. |
| Native CSS | Use custom properties for design and motion tokens, with small, organized files for base styles, components and motion. Retain useful Stitch token values and validate them against actual composition. Compiled Tailwind could ease migration of large utility-heavy layouts, but a single custom page warrants avoiding the additional build integration and utility-heavy markup at the outset. No browser CDN. |
| Modular vanilla JS | One entry imports only controllers that exist, such as showcase/enlarger and motion preferences. Keep state local, export cleanup where needed and rely on native links, history and scrolling. Interactive controls and announcements require deliberate focus and failure handling. Skip a framework and state store. |
| Native CSS animations, Intersection Observer and SVG | CSS handles timed entrances and interaction states. One shared observer handles section visibility and one-shot entrances. Small SVG paths illustrate the workflow, with HTML conveying the meaning. Stroke animation can repaint. Profile the bounded region. Optional CSS scroll timelines use feature detection and a static fallback. |
| Web Animations API | Evaluate cancellation and interruption for the switcher if CSS and a small state controller fail rapid-switch tests. Store and cancel only animations owned by the component. |
| GSAP and ScrollTrigger | Evaluate during advanced cinematic work if a concrete beat needs more sequencing or scroll coordination than the native stack provides. Compare the native and library prototype on visual benefit, maintenance, transfer bytes, traces, lifecycle and accessibility. Adoption requires evidence and approval. Preserve native scrolling and omit pinning, simulated inertia and loops. |

References: [Vite production build](https://vite.dev/guide/build) · [Vite public directory setting](https://vite.dev/config/shared-options.html#publicdir) · [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite) · [Playwright browser coverage](https://playwright.dev/docs/browsers) · [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) · [MDN Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP).

## 3. Proposed directory structure and privacy boundary

| Path | Purpose |
|---|---|
| `code.html` | Original canonical Stitch reference at the workspace root. Preserve in place. |
| `assets/` | Existing original wordmark, icon and screenshots, reference ZIPs and extracted copy. Preserve all files in place. Treat this directory as private to the project workspace. |
| `AGENTS.md`, `DESIGN.md`, `MOTION.md`, `PRODUCT.md`, `ROADMAP.md` | Project documentation at the workspace root, outside the site root. |
| `site/package.json`, `site/package-lock.json`, `site/vite.config.js` | Build commands, reproducible toolchain and release boundary. Set the Vite root explicitly to `site/`; disable automatic public-directory copying with `publicDir: false`. |
| `site/index.html` | Production HTML entry and static content. |
| `site/src/styles/` | Tokens, base/layout, components and motion styles. Introduce files as needed. |
| `site/src/main.js`, `site/src/components/`, `site/src/motion/` | Enhancement entry, interactive components and lifecycle/scene modules. Create them when their first implementation lands. |
| `site/src/media/` | Only approved, optimized public derivatives and, if needed, cleared fonts. Import assets so they are part of the build graph. |
| `site/tests/`, `site/playwright.config.js` | Targeted browser and release-integrity checks added with their first required use. Test results and artifacts remain outside the output. |
| `site/dist/` | Generated static build. This is the sole deployment input. |

**Local screenshots.** In Stage 2, if the redesign needs the current private captures, use a loopback-only dev-server route for the exact two filenames and a dev-only HTML substitution for their URLs. Keep these inputs outside the production graph and outside `site/`. Bind to loopback and retain strict filesystem access. Do not enable LAN preview with uncleared captures. Serve private images only through the exact allowlisted dev paths. Keep that route out of the preview and build handlers. Release HTML uses cleared media or a readable placeholder and has no reference to the dev route. The release build gate rejects placeholders as well as uncleared captures when verifying the full showcase for launch.

**Production gate.** Explicitly allow the approved public media with their expected paths and SHA-256 hashes. Check the production asset graph and clean `dist/` after every build intended for release. Reject source paths or imports outside the production source root except the necessary toolchain, unexpected images or fonts, archive or reference files, development routes, source maps and secret material. Prevent an unchecked image from being hidden inside JS/CSS by disabling automatic asset inlining for media or auditing data URLs. Compare output media hashes to their cleared inputs and the known private originals. Serve only `site/dist/` in production with directory listing disabled. Verify that representative private paths fail and that the served manifest matches the inspected output. Keep original asset consent separate from where a file happens to live. Apply this boundary to any externally shared preview as well as deployment.

## 4. Design and asset strategy

Use the Stitch design for hierarchy, existing tokens and handoff context. Build the composition around the real Overview in the desktop hero, with a quiet near-black canvas, authentic textured branding and a legible visual entry to Upload Queue. Align type, frame edges and narrative captions on a shared grid. Use fluid headline sizing, deliberate section spacing and readable line lengths. On narrow screens keep native scrolling, meaningful content order, reachable navigation and an accessible way to enlarge the screenshots. Avoid generic card grids, decorative badges and repeated glowing accents. Use the three-stage workflow as a bridge between views, and QA the settled state before adding motion. Propose major shifts such as hero or section reordering, type-family changes or larger changes to brand treatment with side-by-side desktop/mobile examples for approval before implementing them. Preserve the approved core interactions.

Widths below are candidates. Heights are rounded from the supplied aspect ratios. Use only candidates needed by measured slots and device pixel ratios.

| Source asset | Candidate output sizes | Encoding and loading |
|---|---|---|
| `DexPort_Logo_HighRes.png` | 192×52, 384×104, 576×157. Optional 768×209 for a larger lockup. | Compare lossless alpha WebP and optimized PNG. Consider alpha AVIF only if its red and white texture looks equivalent at display sizes and it wins on bytes. Eager in the header with reserved dimensions. |
| `DexPort_Textured_Icon.png` | 48×48, 96×96, 144×144, 192×192. Separate small favicon if needed. | Compare lossless alpha WebP and PNG. Test alpha AVIF only where it adds measurable value. Eager if critical to the hero, otherwise load normally with no special priority. |
| `DexPort_Overview_4x.png` | 480×219, 768×350, 1,120×511, 1,600×730, 2,240×1,022. | Compare AVIF/WebP with lossless WebP or original as a quality reference. Use responsive `srcset` and `sizes`, intrinsic size, and eager hero loading. Set high fetch priority only if the image is confirmed as the LCP element or tests show it helps. |
| `DexPort_Upload_Queue_4x.png` | 480×221, 768×353, 1,120×515, 1,600×736, 2,240×1,030. | Compare AVIF and WebP. Defer until near its visible section or requested in the switcher. Reserve frame space and decode the selected source before crossfade. |
| Cleared enlargement candidates | Reuse 2,240 px wide where readable. Test a larger, separately approved size only if detail warrants it. | Fetch on explicit request. Preserve full frame and exact application content. Use only derivatives of the cleared public source. |

Use `picture` only where a format alternative is useful, with a tested fallback. Compare outputs visually at 1× and 2× on dark surfaces and at enlargement. Check wordmark edges, alpha halos, saturated red text, fine separators, compression bands and metadata clearing. Prefer fresh authentic demo captures or approved destructive pixel redaction as described in PRODUCT.md. Clear names, avatars, queue titles and schedules, sources and thumbnail rights. Review the metadata and every exported size. Keep all masters unchanged. No derivatives are produced in Stage 0E.

## 5. Implementation stages

### Stage 1 — Production project foundation and local preview

- **Objective and scope.** Establish the nested static build and developer workflow. Configure the site root, disabled public copying, loopback preview and clean build output. Use minimal semantic HTML with the DexPort name, exact motto and a working Explore the app anchor to a simple product section. Check the installed Node/npm pair against the selected Vite release before installing the scoped dependency.
- **Expected changes.** `site/package.json`, lockfile, `site/vite.config.js`, `site/index.html`, optional minimal configuration for excluding generated output from source sharing.
- **Dependencies.** Stage 0E approval, available compatible Node/npm and package access. No public asset or installer approval needed.
- **Acceptance and verification.** Run development and production preview locally. Confirm page response, CTA and console. Build from a clean output directory, inventory it and confirm no original images, reference documents or archives are present. Compare protected hashes.
- **Risk and stop.** Vite root/public-directory mistakes or toolchain incompatibility. Stop at a working local foundation and report, before asset integration.

### Stage 2 — Authentic branding and optimized asset integration

- **Objective and scope.** Process the brand derivatives and wire the two-view artwork to responsive slots. Use the exact loopback-only private route for existing captures if public clearance is pending. Render useful static captions in production where media is withheld. Prepare the release-media allowlist.
- **Expected changes.** `site/src/media/`, HTML image slots, frame styles, optional dev-only Vite hook and build-integrity check.
- **Dependencies.** Stage 1 passes. Derivative tooling and brand originals available. Public screenshot derivatives depend on clearance. Local-only screenshot work can proceed before it.
- **Acceptance and verification.** Compare against originals, inspect alpha and pixel fidelity at representative DPRs, verify sizes selected in Network, and try direct private-path requests against loopback production preview. Confirm no uncleared variants appear in output and no masters have changed.
- **Risk and stop.** Text compression, asset leakage and unnecessary duplicate transfer. Stop after still artwork review and integrity evidence with privacy status stated for each screenshot.

### Stage 3 — Core website layout, content and functionality

**Progress.** Stage 3 layout, navigation, showcase controls and closing are implemented, including the approved accessible enlargement. The production build and source-level checks passed. Visual acceptance is pending because this environment could not connect to the local preview. See DESIGN.md for the viewport and interaction checklist.

- **Objective and scope.** Produce a complete static page with navigation, hero, static figures or privacy-safe fallbacks, workflow, factual Windows category copy, FAQ and footer. Use only approved claims and on-page links. Define focus, touch behavior and no-JS baseline.
- **Expected changes.** `site/index.html`, base/layout/tokens and component CSS. Add JS only for a proven baseline interaction need.
- **Dependencies.** Stage 2 slots and approved text. Major composition departures from DESIGN.md require approval before implementation.
- **Acceptance and verification.** Compare desktop and mobile captures with the approved direction, click every nav link, check CTA with JS disabled, walk headings and focus, and confirm no fictional versions, requirements or public destinations.
- **Risk and stop.** Generic composition or content scope creep. Stop at an approved static experience before staging motion.

### Stage 4 — Premium cinematic motion and interactive product showcase

- **Objective and scope.** Implement ordered sub-batches. First add shared tokens, Full/Lightweight/Reduced, discreet footer preference and nav/press feedback. Then add logo reveal, staggered and masked typography emphasis and the Overview perspective-to-flat hero. Next add the keyboard-operable screenshot switcher, decode-aware crossfade and accessible enlargement. Finish with one-shot workflow SVG, scroll-triggered chapter transitions and closing accent. Each sub-batch must leave the page usable in its settled state.
- **Expected changes.** `site/src/styles/` motion sheets, `site/src/main.js`, focused files in `site/src/components/` and `site/src/motion/`, HTML hooks and targeted interaction tests.
- **Dependencies.** Stage 3 approved. Local assets adequate for private development and cleared media required for public testing. Native stack first.
- **Acceptance and verification.** Check controls from first paint, hero settled flat by about 760 ms when ready, no replay on returning, no layout shift, rapid switch latest-intent behavior, failed-image handling, readable dialog with Escape and focus return, and static workflow in Reduced. Trace each major sub-batch on iGPU and Lightweight mobile.
- **Risk and stop.** GPU layers, delayed focus and asynchronous decode races. Stop when the approved motion is stable and measured without optional experiments.

### Stage 5 — Advanced animation prototypes and professional visual refinement

- **Objective and scope.** Prototype interactive annotations, magnetic CTA, cursor-reactive lighting and bounded parallax individually. Compare before/after recordings with the baseline. Assess attention, clarity, quality, keyboard/touch behavior, frame and startup cost. Evaluate WAAPI or GSAP/ScrollTrigger against a concrete advanced sequence where warranted.
- **Expected changes.** Isolated changes to the owning styling, component or motion module, plus comparison notes or test evidence. Dependency changes require a justified approval.
- **Dependencies.** Stage 4 traces and stable native implementation.
- **Acceptance and verification.** For each prototype retain evidence of meaningful visual benefit and measured cost against Section 6. Pointer effects stay fine-pointer-only. Annotations convey verified value and can be used with keyboard and touch. Keep variants isolated and record an adopt, refine or defer decision.
- **Risk and stop.** Effects competing for attention or shipping an unnecessary runtime. Stop after review of individual prototypes and approved refinements.

### Stage 6 — Responsive design, accessibility and performance optimization

- **Stage 5 handoff.** The owner approved the simplified showcases for visual acceptance. Stage 6 checks the current automatic reveals and private responsive screenshots. The manual screenshot controls were removed during Stage 5.

- **Objective and scope.** Tune art delivery, typography, layout, focus, state semantics, motion lifecycle and measured asset or rendering bottlenecks across devices.
- **Expected changes.** Targeted HTML/CSS/JS and approved media adjustments. Add focused regressions for observed issues.
- **Dependencies.** Stages 4–5 decisions and access to the instruments and devices in Section 6.
- **Acceptance and verification.** Validate width and zoom matrix, contrast, screen-reader flows, touch and reduced-motion behavior. Repeat frame/decode/memory traces and browser waterfalls. Apply measured fixes and rerun affected checks.
- **Risk and stop.** Cheaper encodes may harm UI text. Heavy testing desktop may hide mobile costs. Stop after budgets are met or any variance has an explicit review decision.

### Stage 7 — Comprehensive testing and production acceptance

- **Stage 7A — owner approved.** The owner completed all six visual acceptance checks. The current Stage 7A website is the approved development baseline.
- **Development freeze — active.** Preserve the approved design, animations, functionality, and privacy protections. Website development is paused until the owner explicitly lifts the freeze. All current application screenshots are private and remain excluded from production builds.
- **Selected deployment infrastructure.** GitHub for version control and Cloudflare Pages for static hosting. Build settings, static headers, screenshot-free layout and GitHub handoff are documented in [DEPLOYMENT.md](DEPLOYMENT.md). Repository creation, push and deployment require separate owner approval.
- **Outstanding pre-launch verification.** Retry `npm audit` with working registry DNS and review applicable findings. Review the staged GitHub files and production manifest for private assets and secrets. After deployment is authorized, verify the actual Cloudflare HTTPS response, security and cache headers, private screenshot exclusion, and desktop and mobile playback. Confirm the launch URL and any domain-dependent metadata before indexing.

- **Stage 6E handoff.** Stage 6D has owner acceptance. The local static build is prepared for final technical review. Domain-dependent SEO, public screenshot and sharing-image approvals, host/header validation, download decision and repository visibility remain public-launch prerequisites. See [site/README.md](site/README.md).

- **Objective and scope.** Verify the clean release candidate with automated browser coverage, Lighthouse, real devices, manual accessibility and release-integrity tests.
- **Expected changes.** Test configuration and focused fixes supported by failures. Results stay out of the release artifact.
- **Dependencies.** Stage 6 acceptance, supported browser/test tooling and approved release-candidate visuals and copy.
- **Acceptance and verification.** Run the complete matrix and three-run Lighthouse medians. Review the deployed-equivalent file manifest and asset clearance. Resolve acceptance failures or record owner-approved variances. Privacy and explicit deployment authorization remain mandatory.
- **Risk and stop.** Browser emulation and lab scores leave gaps. Record each untested environment. Stop at the release-candidate approval checkpoint.

### Stage 8 — Release preparation and authorized deployment

- **Objective and scope.** Confirm hosting/domain, production headers and indexing behavior, verify the candidate artifact, and deploy only after separate explicit authorization. Document rollback to the last known good static artifact if one exists.
- **Expected changes.** Hosting configuration only if authorized, final metadata, release documentation and generated deployment artifact.
- **Dependencies.** Stage 7 sign-off, public screenshot clearance, approved claims and a selected host. Installer and repository links require confirmed destinations if included. Their absence permits an approved showcase-only release.
- **Acceptance and verification.** Compare served manifest with the approved build, smoke-test links and images, inspect headers, canonical and social metadata, verify private files are unavailable, and record the actual release URL and deployment result.
- **Risk and stop.** Wrong publish directory, caching, stale canonical or misconfigured headers. Stop before deployment until authorized, then stop after production smoke tests and report.

## 6. Testing and proposed budgets

Use Playwright as a dev/test-only candidate for deterministic browser smoke and interaction checks on Chromium, Firefox and WebKit, served from the built artifact. Add targeted tests for the features being introduced, with mobile/reduced-mode emulation, controlled image failure and JS-off contexts. WebKit automation complements real Safari and phone testing. Lighthouse measures repeatable lab conditions and helps diagnose changes. It cannot certify accessibility or represent real users. Record audit settings and separate real-device findings from lab results.

| Area | Acceptance check |
|---|---|
| Build, security and asset privacy | Clean lockfile install and reproducible build process, successful local preview, zero unresolved references, zero uncleared assets and no credentials. Inspect allowed scripts and asset graph, validate output file hashes and test direct requests for private files, development routes and source maps. Review external origins, keep runtime free of unapproved CDN code, and test host CSP, content type handling and referrer policy on the production-equivalent host. Do not print secret values during scans. |
| Console, nav and CTA | Zero unhandled page errors or unexpected console errors on normal flows. Every anchor targets a unique existing section. Keyboard-activate Explore the app. No download or GitHub CTA until the destination is confirmed. |
| Showcase and images | Verify both views, accessible names, correct captions, crop-free frames and stable dimensions. Test delayed/failed requests and 20 rapid switches, ensuring the latest selection wins. Test enlarged display, close and focus return via mouse, keyboard and touch. Check `currentSrc`, transfer sizes, DPR/slot selection and no eager request for enlargement. |
| Responsive and accessible | At 320, 390, 768, 1,024 and 1,440 CSS px, check no page overflow, stable layout, keyboard order, landmarks, visible focus and readable captions. Check 200% text zoom, WCAG 2.2 AA contrast and reachable touch controls. Run screen-reader smoke tests with NVDA on Windows and VoiceOver on Safari or iOS. Native disclosures and static content remain usable without JS. |
| Motion and memory | Test Full, Lightweight, Reduced, OS priority, footer settings, keyboard use during motion and three hide/resume cycles. Verify no decorative animation when idle, hidden or offscreen. Use DevTools traces and memory snapshots after warm-up and 20 switch/enlarge cycles. No accumulating detached nodes, listeners or owned animation instances, and no sustained growth in retained layers or heap after settling. Treat browser cache retention separately. |
| SEO | Verify the title, factual description, language, headings and share image clearance. Inspect crawlability, canonical and robots configuration after the domain is chosen. Exclude private preview origins from indexing and add structured data only with verified facts. |
| Lighthouse and vitals | Target median 95+ for Performance, Accessibility, Best Practices and SEO where applicable, using three cold-cache runs per mobile and desktop preset. Record versions, build, viewport, throttling and test URL. Target lab LCP ≤2.5 s and CLS ≤0.10. Track field p75 INP ≤200 ms only when sufficient real measurement exists. |
| Frame and main-thread budgets | On a 60 Hz integrated-GPU Windows laptop at 1,366×768, target ≥95% of active frame intervals ≤20 ms, zero motion-attributable tasks ≥50 ms, and p95 motion callback work ≤2 ms. Repeat on a real mid-range phone in Lightweight where hardware permits. Capture hero, scroll, switcher and hide/resume in three comparable runs. |
| Transfer and raster budget | Start with motion JS ≤8 KiB gzip and zero third-party animation bytes for the baseline. Target the Overview at 60–150 KB on mobile and 150–300 KB on desktop, with comparable Queue sizes. Normal scene uses at most two screenshot layers during a swap, about 18 MiB source decode at maximum planned width before compositor overhead. Keep no permanent will-change and no continuous rendering loop. |

## 7. Readiness and release blockers

**Stage 1 is ready to begin after approval.** The workspace has the reference, original artwork and project rules needed to start. Confirm Vite compatibility with the actual host toolchain and dependency access during Stage 1. Public screenshot clearance, installer and repository URLs, an approved host and unverified product claims do not block that scoped local work.

**Later approvals.** Confirm cleared artwork and rights for the complete public showcase, public copy and claims, substantial visual departures, any optional animation dependency, the hosting target and release authorization. Pending installer and repository URLs gate their corresponding links. Record measured budgets and the privacy/build audit before release. No runtime performance, browser tests or deployment work was completed in Stage 0E.
