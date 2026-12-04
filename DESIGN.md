# DexPort website design baseline

Stage 0B · Audit for approval

The canonical reference is root-level `code.html`. The public product is DexPort, a Windows desktop app for automated YouTube Shorts preparation, scheduling and publishing. Only the Overview and Upload Queue screens are approved for presentation. Line numbers below refer to the canonical export.

The audit covers all 402 lines, the project rules and the four approved PNGs. Findings marked **Confirmed** are supported by source or local asset inspection. **Browser check** marks hypotheses about rendered behavior, network availability or measured performance. **Owner check** marks claims or publication decisions that require product evidence. The severity reflects launch impact. Browser, accessibility tooling and Lighthouse scores have yet to be measured.

## 1. Existing Stitch design and architecture

A single static HTML document uses Tailwind's browser CDN with the Forms and Container Queries plugins, inline Tailwind configuration and a small inline stylesheet for Material Symbols. Google Fonts supplies Afacad Flux, Instrument Sans, Source Code Pro and Material Symbols Outlined. Stitch's `data-design-text-token` and `data-component-*` attributes describe the export. No application JavaScript handlers, routing, build pipeline or backend are defined in the export. Dark styling is applied directly. Light-theme tokens exist in configuration, with no theme switch.

| Order | Section | Existing composition and behavior |
|---|---|---|
| 1 | Header, 137–170 | Wordmark, desktop navigation and GitHub/Download links. Header is in normal document flow. |
| 2 | Hero, 172–202 | Centered app icon, slogan, description, two CTAs and a version/platform string. |
| 3 | Showcase, 204–209 | Wide framed Overview image in its own section, with an alt attribute and no heading. |
| 4 | Workflow, 211–259 | Heading and three cards explaining preparation, scheduling and uploading. |
| 5 | Capabilities, 261–290 | Queue image followed by copy in source order. Desktop uses a 7/5 split. |
| 6 | System and getting started, 292–345 | Compatibility table and installer/release links in a 6/6 desktop split. |
| 7 | FAQ, 347–384 | Three native disclosure controls with the first open. Opening more than one is allowed. |
| 8 | Footer, 387–397 | Brand line, duplicate download/GitHub actions and architecture label. |

### Existing tokens and layout

| Role | Canonical values or behavior |
|---|---|
| Brand and actions | Brand red `#E50000`, vivid red `#FF0000`, deeper action/hover `#B60100`, on-action white `#FFFFFF`. |
| Dark surfaces | Canvas `#0E0E11`, panel `#131316`, container steps `#1B1B1E`, `#1F1F22`, `#2A2A2D`, `#353438`. |
| Text and borders | Primary `#E4E1E6`, secondary `#ADAAAE`, subtle border `#303033`, standard outline `#78767A`. |
| Light palette, configured | Canvas `#FCF8FC`, text `#1B1B1E`, primary `#B60100`. Full palette is in lines 17–42. |
| Display and headings | Afacad Flux. Hero 64/68 px on desktop and 32/36 px at smaller sizes, both 700. Section H2 36/42 px and 24/30 px, both 600. An additional 48/54 px display role has a 28/34 px counterpart. |
| Body and labels | Instrument Sans. Body 18/28 or 15/24 px, titles 20/28 or 16/24 px, labels 14/20 or 12/16 px. |
| Metadata | Source Code Pro, 13/20 or 12/16 px. |
| Spacing and width | 4, 8, 16, 24 and 32 px gutters, 64/96 px section spacing, 24 px page sides, 1,200 px main container and 800 px FAQ container. Header is 80 px tall. |
| Components | 4/6/8/12/16 px radii, red primary buttons, outlined secondary buttons and cards, subdued divider rows, framed screenshots. |
| Responsive layout | Main cards and split sections default to one column. Workflow and navigation change at `md`, splits and large headline sizes at `lg`, and footer alignment at `sm`. Under standard Tailwind defaults these are 768, 1,024 and 640 px respectively. |
| Motion | 150 ms ease-out state transitions, plus configured 220 ms surface-enter easing. Actual interactions use color changes on hover and FAQ chevron rotation. No choreography, scroll animation or product switching is present. |

## 2. Technical findings

| ID | Severity | Evidence | Finding and release implication |
|---|---|---|---|
| T01 | High | Confirmed | Distribution path is incomplete. Header and footer Download links scroll to the existing `#download` block. The hero button has no handler. The setup link points back to its own block and does not fetch a file. All four `#github` links lack a matching ID, including Release Notes. `#top`, `#showcase`, `#workflow`, `#requirements` and `#faq` resolve in the source. |
| T02 | High | Confirmed; owner check | Placeholder release copy appears as fact. The page advertises v1.4.2, an open-source release, an available public repository with issues and checksums, a signed installer, Windows 10 build 19041+/Windows 11 x64 and a 250 MB minimum. The baseline supplies no release evidence or verifying destinations. Verify each claim or omit it. |
| T03 | High | Confirmed; owner check | Marketing and FAQ assert encrypted OAuth tokens and history, local storage, 9:16 and duration validation, reusable title/description/tag templates, recurring slots, resumable recovery, local status logs, bulk capacity, exact publish windows, visibility rules and automatic archiving. Product owner's approved preparation/scheduling/publishing description supports the broad workflow. It does not establish these specific behaviors, scale, architecture or security claims. |
| T04 | High | Confirmed; browser check | The wordmark, icon, Overview and Queue all point to four Google-hosted image URLs. The four approved local files are unused. The source cannot establish byte or visual identity, ongoing availability, cache behavior or the dimensions of those remote images. Actual external responses were not checked. |
| T05 | High | Confirmed | Production styling depends on an unversioned browser-CDN script in the document head, with no integrity metadata, plus external font and image requests. The script runs with page privileges and adds startup work. Inline config and CSS would need deliberate handling in a restrictive Content Security Policy. Hosting headers, actual asset responses and caching remain unverified. Review dependencies and hosting configuration before release. |
| T06 | Medium | Confirmed; browser check | Section navigation is hidden below `md` with no mobile replacement. The 80 px header uses a single flex row for branding and two CTAs with fixed gutters. Test width pressure, wrapping and horizontal overflow at 320–390 px and under zoom. The hero CTA group already wraps. |
| T07 | Medium | Confirmed; browser check | Screenshots lack explicit intrinsic width/height or aspect-ratio reservation and use one raster source each with no `srcset`, `sizes` or explicit loading priority. Queue artwork is offscreen initially in typical layouts yet has no lazy loading. Confirm layout shifts, LCP element, actual transfer and decode costs in browser. The mobile queue screenshot may be too small to read. |
| T08 | Medium | Confirmed; browser check | Main, header, footer, H1, image alts and native disclosures provide a usable semantic starting point. The showcase has no heading or programmatic name, and there is no explicit skip link, focus-visible styling or reduced-motion treatment. Verify browser focus indication, logical order, disclosure announcements, control spacing and table access at narrow widths. |
| T09 | Medium | Browser check | Narrow layouts stack the queue image before its heading/copy. Three workflow columns start at `md`, where titles and copy may stack unevenly. The requirements table can scroll inside its wrapper. Verify actual overflow containment, keyboard access, 200% text zoom and 320 px reflow. Verify the fixed 1,024 px page minimum and large section padding on short viewports. |
| T10 | Medium | Confirmed; browser check | Source token math gives white on red about 4.85:1 and muted text on canvas about 8.39:1. The subtle border against the panel is about 1.41:1. Treat that border as decorative unless a control has another sufficient boundary or state indicator. Test focus rings, hover states, fallback fonts and final colors in browser. |
| T11 | Medium | Confirmed | The head has an English language declaration, viewport and title. It lacks a product meta description, canonical URL, social share metadata, favicon and structured data. Add a factual title and description first. Canonical and share URLs depend on launch URL approval. Add structured data only if supported by verified facts. Robots, indexing, redirects and sitemap depend on hosting scope and cannot be inferred. |
| T12 | Medium | Confirmed; owner check | The approved PNGs show visible channel/profile details and queue items or thumbnails. Review the full-resolution pixels for public clearance and any personal details before publishing. Sidebar labels for other tabs appear as context inside the approved screenshots. Feature presentation must stay limited to Overview and Upload Queue. |
| T13 | Low | Confirmed; browser check | The export requests three text families and a variable ligature icon font with `display=block`. Inspect font payloads, fallback layout and behavior with blocked networks. Existing disclosure and hover effects are lightweight in source. Browser frame timing and reduced-motion behavior are unmeasured. |

No critical defect was established by the static review. Broken release controls, claim clearance, asset integration and preview-CDN dependence are production blockers. No embedded credential or OAuth token was identified in the inspected HTML. This review does not establish the security of the desktop app or a future deployment.

Source references: [Tailwind Play CDN guidance](https://v3.tailwindcss.com/docs/installation/play-cdn) · [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) · [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).

## 3. Visual design assessment

The export's strongest decisions are its direct slogan, compact navigation, dark palette with a single red accent and large product frame. The approved textured arrow and irregular white/red wordmark offer a recognizable identity. The current hierarchy gives the centered slogan and download cluster most of the hero, while the full-width Overview frame sits in a separate section. That can leave the first viewport without enough product evidence, especially on a short laptop display. The small framed icon repeats branding already carried by the header. Stacked text tokens and generous gutters are coherent in source. Repeated 96 px section padding and similarly weighted frames, borders and boxed rows risk flattening the page rhythm.

The equal workflow cards, uppercase stage tags, generic icon ligatures, alternating dark bands and broad claims are familiar template patterns. The Queue split helps break that repetition. A near-black screenshot within a near-black panel needs deliberate separation and direct captions. On mobile, the source stacks most content safely in principle, but the missing section navigation and shrinking desktop artwork create a discoverability and legibility gap. These judgments come from the source composition and inspection of the approved artwork. Rendered alignment and first-fold balance still need browser review.

### Proposed refinements for approval

| Area | Recommendation and quality bar |
|---|---|
| Hero and pacing | Bring the real Overview into the first desktop composition and use it as the main visual anchor. Let the slogan carry the emotional message and use one short sentence to say what DexPort does. Use Apple's product-led composition and section pacing as a benchmark. |
| Type | Keep a clear split between headline, body and actual metadata. Test a fluid headline scale between the current steps and keep paragraphs within roughly 45–70 characters on wide layouts. Keep decorative all-caps and mono labels rare. |
| Brand and color | Use the original textured icon selectively and the original wordmark with generous clear space. Let red mark the primary action, selected state or a specific visual detail. Use quiet neutrals and restrained edge contrast. Nothing's distinctive graphic identity is a benchmark for how consistently to use one's own assets. |
| Product and workflow | Pair Overview with a short caption and follow with the Queue at the point where the workflow reaches scheduling. Describe visible controls and queue states in HTML. Try a single connected sequence for Prepare, Schedule and Publish, with equal semantic access in a stacked mobile view. Use Linear's product legibility as a benchmark. |
| Grid and spacing | Keep a shared alignment line for headlines, frames and copy. Start with 16–24 px mobile side padding, 24–32 px desktop gutters and 48–96 px section intervals according to content relationships. Use 320/390, 768/1,024 and 1,440 px widths as review points. |
| Components | Links navigate or fetch an approved destination. Buttons change UI state. Use one primary action per section, unobtrusive secondary actions, visible focus, consistent press/hover states, and a compact navigation where needed. Preserve native FAQ disclosure and semantic table headers if those sections remain. Use Raycast's interaction clarity as a benchmark. |
| Screenshot frames | Use a thin perimeter and modest radius with the full aspect ratio visible. On narrow screens pair the frame with a concise explanation and consider a keyboard-accessible full-size view. Any approved closer detail should come from the original screenshot and be clearly identified. |
| Content discipline | Replace filler badges, speculative numbers, repeated headers, generic gradients, decorative bento panels and stock-style product mockups with actual product evidence. Publish only verified copy and destinations. Show only the two approved tabs. |
| Accessibility | Target WCAG 2.2 AA. Use 4.5:1 contrast for normal text, 3:1 for large text and relevant control/state visuals, visible keyboard focus and well-spaced controls. Aim for 44 px touch areas where practical. Include a skip link, useful image alt and equivalent captions, a logical heading structure, reduced-motion support and a usable no-motion experience. |

## 4. Motion opportunities for Stage 0C consideration

Potential cost is an estimate for a limited effect on the proposed surface. Large layers, filters and concurrent motion can raise cost on integrated graphics.

| Effect and location | Purpose and expected impact | Potential cost and constraint |
|---|---|---|
| Cinematic brand reveal · hero | Introduce the real wordmark once and establish the red/black identity. | Low. Short opacity and transform on a small layer, with immediately available content. |
| Staggered typography · hero | Move attention from slogan to explanation to CTA. | Low. Stagger whole lines or groups and retain normal text semantics. |
| Masked text reveal · section titles | Give chapter entrances a crisp editorial edge. | Low to medium. Prefer translated text inside a small clipped wrapper over an animated path. |
| Scroll-driven storytelling · Overview to Queue | Connect the screenshots to how clips move through DexPort. | Medium. Keep standard scroll and make every chapter readable in static order. |
| Screenshot perspective · Overview entrance | Give the app frame depth, then settle it flat for legibility. | Medium. Large transform layers consume GPU memory. Use a short transition and a flat mobile/reduced-motion state. |
| Parallax · small hero accent | Create depth behind the product without moving core content. | Medium. Bound the travel and scroll range. Avoid full-screen blur and document-wide handlers. |
| Interactive showcase · Overview and Queue | Let users switch between approved views with a controlled transition. | Medium. Large image decode and overlapping layers need testing. Use keyboard/touch access and a layout that reserves space. |
| Animated workflow · three stages | Trace one clip from preparation through scheduling to publishing. | Low to medium. Reveal short connector strokes and states once. Use HTML labels and a static equivalent. |
| Cursor-reactive lighting · screenshot frame | Add a slight edge highlight that responds to pointer position. | Medium to high if filters or broad repaint areas are used. Limit to fine pointers and a small surface. Stop when idle or offscreen. |
| Magnetic button · optional hero CTA | Give the pointer interaction a subtle sense of depth. | Low if the visible layer shifts a few pixels. Keep the actual hit target and focus position stable. |
| SVG animation · workflow or disclosure accent | Explain progress or state change using small vector movement. | Low for simple stroke/transform effects. Avoid filters or many simultaneously animated paths. |
| Navigation micro-interactions · header | Clarify hover, focus and active section. | Low. Use short opacity/transform or color changes, with an equivalent visible focus state. |
| Cinematic section transition · product to workflow | Create a visual handoff from the app frame to the explanation. | Low to medium. Limit the effect to the boundary and use a short surface or line reveal. |

Prefer CSS for simple motion. Evaluate GSAP and ScrollTrigger in Stage 0C only if advanced sequencing needs them. Avoid scroll hijacking, artificial delays and continuous offscreen rendering. Use coarse-pointer and reduced-motion fallbacks. Target smooth 60 FPS where hardware permits. Capture traces on a representative Windows integrated-GPU laptop and test mobile on touch hardware before committing to complex motion.

## 5. Approved asset optimization plan

The following are proposed derivative widths. Serve only the sizes called for by the layout and DPR. All four originals are retained. No derivative files were created.

| Asset under `assets/` | Original and alpha | Candidate widths and formats | Loading |
|---|---|---|---|
| `DexPort_Logo_HighRes.png` | 4,148 × 1,128, 399,750 B, transparent | 192/384/576 px for header, with 768 px only if used in a larger lockup. Lossless WebP or optimized PNG as alpha-preserving candidates. | Eager when used in the header. Reserve intrinsic space. |
| `DexPort_Textured_Icon.png` | 2,043 × 2,043, 361,083 B, transparent | 48/96/144/192 px depending on displayed size and DPR. Lossless WebP or optimized PNG. Use a separate small favicon derivative if needed. | Eager if used in the hero. Treat redundant branding as decorative in context. |
| `DexPort_Overview_4x.png` | 6,400 × 2,920, 3,122,491 B, opaque RGB | 480/768/1,120/1,600/2,240 px. Compare AVIF and WebP with lossless WebP as a text-fidelity reference. | Use `srcset`/`sizes` and dimensions. Load eagerly if it anchors the first viewport. Use high fetch priority only if it is the measured LCP image. |
| `DexPort_Upload_Queue_4x.png` | 6,400 × 2,944, 5,039,320 B, opaque RGB | 480/768/1,120/1,600 px, with 2,240 px for a full-width view or established need. Compare AVIF and WebP. | Lazy-load in a below-fold section. For a switchable panel, load on demand or after the first frame if latency tests justify it. |

Maintain original aspect ratio and RGB color appearance. Keep clean alpha edges on black and lighter dark surfaces, especially the worn red texture and the white/red lettering. For screenshots, evaluate size-matched encodes at 1× and 2× on display. Check fine UI text, thin dividers, red status indicators and dark gradients for smearing, color bleed or banding. Avoid aggressive chroma subsampling if it softens red text. Start with an exploratory 60–150 KB mobile Overview and 150–300 KB desktop Overview target. Use comparable budgets for Queue at comparable widths. Favor readable screens over those trial budgets. Serve larger detail only when requested. The untouched screenshots contain approximately 18.7 and 18.8 megapixels each, or about 71 MiB each if decoded to four bytes per pixel at full size.

## 6. Approval and acceptance

| Stage 0B acceptance check | Result |
|---|---|
| Read AGENTS.md and review every line of root code.html | Complete |
| Map section hierarchy, dependencies and existing interactions | Complete |
| Identify and severity-rank technical risks with source and verification status | Complete |
| Record existing tokens and proposed visual, accessibility and responsive refinements | Complete |
| Document all requested motion candidates with purpose, effect and cost | Complete |
| Inspect all approved PNGs and plan responsive derivatives without producing files | Complete |
| Preserve the canonical export, copies, archives, project rules and originals | Complete. All nine pre-existing files matched their pre-audit SHA-256 hashes and DESIGN.md was the only added file. |
| Browser/runtime and production performance verification | Pending. Source-based audit completed. |

Before implementation approval, confirm which release claims may be published, identify actual destinations for the installer and GitHub/release notes or approve omission, and clear the public screenshot contents. Confirm the hero and screenshot presentation direction before investing in motion. Before release, use keyboard and screen-reader checks, touch and zoom/reflow checks, network-failure tests and measured Lighthouse runs. For the 95+ target, record the Lighthouse version, browser, viewport, network and CPU profiles, build, test URL and median of three cold-cache runs. Report any limits that integrated graphics or mobile testing exposes.

## Stage 3 implementation

The approved Stage 3 redesign replaces the original single-column landing-page treatment with shared section edges and a unified product frame. The page now runs in this order: header, hero, product showcase, workflow, Windows/getting started, FAQ, closing CTA and footer. The original Stitch audit above remains the design reference.

| Area | Implementation |
|---|---|
| Layout | Shared shell maximum 84 rem (1,344 CSS px at the default font size). Gutters clamp from 16 to 48 px. Windows and FAQ use a 12-column desktop split, eight columns up to the tablet breakpoint and four columns up to the mobile breakpoint. The workflow uses a three-step rail and switches to a vertical rail on mobile. |
| Spacing | Shared incremental tokens 8, 12, 16, 24 and 32 px. Section spacing clamps from 48 to 96 px. Split-grid gaps clamp from 16 to 40 px. Control and frame radii are 8 and 14 px. |
| Typography | One local sans stack led by Segoe UI Variable with Segoe UI and system fallbacks. Hero 42–104 px, section heads 30–56 px and subtitles 20–26 px. Body is 16 px at 1.6 line height and control labels are 14 px. Heading and control size values follow the root font size. |
| Color | Canvas `#101013`, section band `#151518`, panel `#19191d`, well `#0b0b0e`, body text `#f5f2f3`, muted text `#b9b6be`, primary action `#d90d17`, headline accent `#ff746e` and focus `#ffada7`. Red light is bounded to the hero. App images have no overlay, filter or opacity treatment. |
| Branding and navigation | Desktop header wordmark 220 × 59.6 px, narrow header 136 × 36.8 px, footer 160 × 43.3 px and hero icon 80–96 px square. At an alpha threshold of 24, the 384 × 104 wordmark derivative has 373 × 94 visible pixels and the 128 × 128 icon has 122 × 122. The original assets are unmodified. Equal desktop side tracks center navigation independently of logo and CTA widths. The sticky header is 78 px at desktop sizes with matching anchor clearance. Narrow screens display a dedicated navigation row. |
| Showcase | One screenshot frame reserves the taller 6400:2944 ratio and contains both images at their own ratio. The Overview is the initial view. Tab selection, contextual captions and a keyboard-operable enlargement dialog use native elements and a small enhancement module. Arrow keys move tab focus, Enter/Space selects, and the modal uses native Escape and close behaviors. Production uses contextual fallbacks and withholds enlargement controls until an image is available. |
| Closing | Windows and FAQ share the column grid. FAQ remains native disclosure with CSS chevrons. The closing CTA points to the showcase. Footer leaves a grid track available for the future motion preference. |

### Manual visual acceptance

The verification environment could start Vite but could not connect to its loopback port. The production build and source-level tests passed. No browser screenshots or rendered bounding boxes were obtained.

1. Open the local development page at `http://127.0.0.1:5173/`. At 1920, 1440, 1366 and 1024 px, check the header center, shared left edges, optical logo balance, centered hero spacing and visible screenshot area. Follow every header link and confirm the sticky header clears the destination.
2. At 768, 390 and 320 px, check for horizontal overflow, clipped text and clear tap targets. Confirm the hero, mobile navigation, workflow rail, Windows columns, FAQ, CTA and footer follow the expected order. Repeat at 200% text zoom.
3. Switch Overview and Upload Queue with pointer, touch and keyboard. Confirm that the image stays undistorted and the frame and following section do not shift. Test arrow/Home/End focus and Enter/Space selection. Verify that the selected tab is announced correctly with a screen reader.
4. Enlarge each screenshot. Confirm Close and Escape return focus to the initiating control. Tab to the scrollable image and check that it is legible at native aspect ratio. Toggle FAQ entries and confirm focus rings remain visible.
5. On the production preview, confirm that captions and fallbacks render and there are no requests to the private screenshot routes. Visual acceptance precedes Stage 4.

## Stage 5.2 implementation

The headerless hero leads into Overview and Upload Queue, followed by the illustrative publishing journey, FAQ and closing brand section. Windows compatibility is stated in the FAQ. The closing uses the authentic icon, a low crimson horizon, an internal CTA and the official motto. The two editorial statements occupy the workflow and closing headings.

## Stage 5.2 implementation

The headerless hero leads into Overview and Upload Queue, followed by the illustrative publishing journey, FAQ and closing brand section. Windows compatibility is stated in the FAQ. The closing uses the authentic icon, a low crimson horizon, an internal CTA and the official motto. The two editorial statements occupy the workflow and closing headings.
