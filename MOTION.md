# DexPort motion architecture

Stage 0C · Approved with Stage 0D refinements

## 1. Requirements and creative direction

**Approved requirements.** Follow AGENTS.md, the approved Stage 0B audit in DESIGN.md and the root Stitch export as the design baseline. Keep the Windows app's red-and-black identity, original wordmark, original motto “Your content, on autopilot!” and authentic Overview and Upload Queue artwork. Essential content and controls work with or without motion. Keep native scrolling. Support integrated graphics and mobile, respect motion preferences, and measure the 60 FPS and Lighthouse 95+ targets. Every animated element needs a purpose. Preserve the source materials.

**Approved direction and implementation boundary.** Concentrate motion on three moments. Introduce DexPort, show the app moving from Overview to Upload Queue, and explain the publishing sequence. Let the rest of the page use short state changes and longer stretches of stillness. Benchmark Apple's product framing, Linear's pacing, Raycast's control feedback and Nothing's brand discipline. Use DexPort's textured red branding as the visual signature. The cinematic hero and two-view screenshot switcher are approved. Include accessible enlargement, prototype interactive annotations during implementation, and provide a discreet footer motion control for Full, Lightweight and Reduced Motion. Start with native CSS, vanilla JavaScript, Intersection Observer and SVG. Evaluate GSAP and ScrollTrigger when implementing advanced cinematic sequences. Detailed timings and budgets remain unmeasured proposals.

Reject scroll hijacking, artificial loading delays and continuous decorative animation loops. Also avoid pinning, simulated inertia, particles, heavy glow, exaggerated bounce, per-character distortion and repeated entrances. Keep readable text, navigation and product details stable at rest. Make visual effects interruptible wherever a visitor can interact or move on.

## 2. Motion tokens and behavior

| Role | Proposed token or rule | Use |
|---|---|---|
| Instant | `motion-none` · 0 ms | Semantic state change, reduced motion, configuration changes and focus interruption. |
| Press | `motion-press` · 90 ms | Small visual-layer scale to 0.985 or 1 px shift. Stable hit area. |
| Feedback | `motion-state` · 150 ms | Hover, focus underline, button release and small icon state changes. |
| Exit | `motion-exit` · 140 ms | A fading outgoing screenshot or decorative marker. No navigation or close delay. |
| Switch | `motion-switch` · 220 ms | Active indicator, panel entrance and simple decorative expansion. |
| Reveal | `motion-reveal` · 360 ms | Hero typography emphasis or one short section accent. |
| Product | `motion-product` · 520 ms | One perspective-to-flat product entrance. |
| Stagger | `motion-beat` · 60 ms, maximum 3 offsets per group | Sequence related elements at 0/60/120/180 ms. Never stagger content word by word. |
| Enter easing | `ease-enter` · cubic-bezier(0.16, 1, 0.30, 1) | Decelerate into the final alignment. |
| State and switch easing | `ease-state` · cubic-bezier(0.2, 0, 0, 1) | Reusable feedback and crossfade timing. |
| Exit easing | `ease-exit` · cubic-bezier(0.4, 0, 1, 1) | Quickly clear outgoing decoration. |
| Spring-like settling | `ease-settle` · cubic-bezier(0.22, 1, 0.36, 1) | Fast release with a damped feel. No overshoot or physics library. |
| Progress easing | `ease-progress` · linear | Match a decorative stroke to measured scroll progress when supported. |
| Travel and depth | `travel-small` · 8 px. `travel-hero` · 16 px. `depth-product` · 1,200 px perspective, up to 4° on X, minimum scale 0.985. | Keep wide artwork close to flat. Annotation labels, control surfaces and long text stay stable. |
| Optional visual displacement | `travel-pointer` · 2 px maximum. `travel-accent` · 12 px total. | Fine pointer-only hover layer and an optional scroll-reactive accent. Neither is necessary for the initial release. |

Entrances establish hierarchy once. Exits belong to elements that genuinely leave or change state. While scrolling, use natural document flow and one-shot accent triggers. Use native scroll timelines only for a small optional effect whose position has a meaningful relationship to scroll. Settle decorative work on focus, interaction, scene exit, page hide or a mode change. Run at most one major scene at a time. At rapid input, the newest intent wins.

## 3. Section storyboard

| Section | Proposed motion and timing | Lightweight / reduced alternative |
|---|---|---|
| Header | Render navigation immediately. Use a 150 ms underline or color transition on hover and focus. Active section can follow document position independently of scrolling behavior. | Color and underline feedback / immediate focus and selected state. |
| Hero | Brief original wordmark accent, staggered typography emphasis, quiet background light and a product frame that settles flat. The motto and links are usable from first paint. | Flat artwork and one small optional mark fade / fully still. |
| Overview showcase | The hero's Overview frame is the start of the product story. A 220 ms divider stroke and caption emphasis lead to the two-view controls as they enter. Reuse the Overview placement if the layout allows. | Static caption and frame with normal document order / static throughout. |
| Workflow | Draw three short connectors or node accents in order after the heading enters. Stages, labels and summaries are already visible. | One color transition per group / static ordered list. |
| Capabilities / Upload Queue | Introduce the Queue at the scheduling beat with a short caption accent. If the same image is in the switcher, use a link or caption here to avoid a second competing showcase. Visitor selection remains authoritative. | Flat Queue frame or link to it / static image, caption and link. |
| System and getting started | Keep compatibility text and the approved CTA stationary. Use the shared hover and press states for real destinations. | Identical semantics with immediate state feedback in reduced mode. |
| FAQ | Keep native disclosures. Rotate the small chevron over 150 ms. If a panel expansion enhancement passes testing, cap it at 220 ms and allow immediate keyboard use. | Native instant disclosure with optional icon treatment / native instant disclosure. |
| Closing and footer | Echo the opening with a single divider accent beside the original brand and the approved next action. Footer links and the discreet motion preference control remain stationary. | Static divider and copy / static throughout. |

### Hero timeline

Times are relative to starting a visible enhancement, near first render. There is no wait for fonts, a timer, an image or a script before exposing the heading and actions. If the enhancement arrives after the visitor has scrolled, focused or interacted, use the settled state. Use progressive overrides from visible baseline styles. Animate a decorative mask or underline rather than hiding essential text before enhancement. If a line-mask treatment clips text on reflow or zoom, use the staggered emphasis alone.

| Time | Full Motion beat | Usability rule |
|---:|---|---|
| 0 ms | Render the header, hero text, actions and reserved Overview frame. Static red edge light is present at low intensity. | Maintain one semantic H1 reading “Your content, on autopilot!” and native link behavior. |
| 0–220 ms | Settle a short mask edge on the authentic textured mark or wordmark. | Brand stays present. Header remains stationary. |
| 60–420 ms | A small clipped accent and short headline translation emphasize the motto as one readable unit. | No per-letter substitutions. A heading that wraps naturally keeps the same reading order. |
| 120–480 ms | Secondary copy settles using the same cadence and a smaller travel distance. | Keep text readable throughout. |
| 180–400 ms | CTA emphasis progresses from primary to secondary, offset by one beat if a secondary action exists. | Animate the decorative layer. Immediate focus, pressed feedback and activation. Only approved destinations appear. |
| 240–760 ms | Overview frame settles from at most 4° X tilt and 0.985 scale into neutral perspective, scale 1 and no translation. | Apply perspective to the frame group. Preserve the raster aspect ratio and pixel content. Trigger only if a decoded frame is ready in time. A late image appears flat. Never wait for or animate an empty frame. |
| On approach to the next section | A short divider accent carries attention into the caption or workflow. | Once per page visit. Native wheel, touch, keyboard and anchor behavior. |

Background lighting is a fixed gradient with, at most, a one-shot opacity adjustment that yields to the product entrance. Skip it if it adds a second large layer. The sequence is designed to settle by about 760 ms in Full Motion and within 220 ms for any decorative Lightweight entrance.

## 4. Interactive product showcase

**Source artwork.** Use `assets/DexPort_Overview_4x.png` and `assets/DexPort_Upload_Queue_4x.png`, or visually faithful responsive derivatives of those originals after approval. Reserve the slightly taller of the two native ratios in the shared frame and contain each image without cropping or stretching. Keep screenshots flat while reading, inspecting, zooming or switching in Lightweight or Reduced mode. Any optional mask is a transient cover on the frame. The underlying image remains complete. The hero perspective is the only proposed default tilt. A persistent cursor tilt would interfere with use and add another large animated layer.

| Trigger or state | Proposed response |
|---|---|
| Initial state | Overview is selected by default. Focus stays at its current location. Queue remains reachable through its control. Without enhanced JS, show both labeled figures in document order when cleared for publication. |
| Activate Overview or Queue | Update selected state, indicator and text immediately. Arrow keys move focus between tabs. Home/End can jump to first/last and Enter/Space activate. Use manual activation so navigation does not request or transition images. |
| Image ready | Use a 140 ms outgoing fade overlapping a 220 ms incoming fade. Keep the outgoing image presentation-only during the overlap. Preserve the tab panel semantics and announce only the current view. Hold the frame size. Animate the indicator using a transform or a local underline state. |
| Loading or error | Change the accessible selection, caption and annotation context promptly. Show quiet localized loading or error text as appropriate. Keep earlier artwork out of the newly labeled panel. Resume with the newest decoded selection only. A failed request leaves helpful text and a retry or direct image link if available. |
| Rapid switching | Cancel the previous transition and discard stale decode results with a request token or equivalent simple check. At most two images are composited during a transition. Remove the exit layer as soon as it finishes or is canceled. |
| Annotations prototype | During implementation, try external labeled buttons with ordinary HTML descriptions. Start with one or two approved details per image. Small numbered markers may be decorative counterparts on wide layouts. Avoid tooltip-only information, hover-only controls, obscured UI or automatic focus moves. |
| Accessible enlargement | Open only by request. Use a flat, accessible dialog or a direct image link when the page is otherwise static. A dialog needs a name, Escape/close, focus containment and focus return, and usable pan/zoom where needed. Load the larger derivative only when requested. |
| Scroll enters a product chapter | Emphasize the caption or section marker once. Do not change the selected tab, commandeer focus, pin the page or override recent user intent. |

A simple crossfade is the proposed default. Prototype a clipped reveal as an **alternative** after verifying readability and frame cost. Keep any animated clipping on a narrow edge or use a stationary clip with a translated decorative layer. Keep accessible captions available when images fail. Before publication, inspect both images at full resolution for account/channel details, titles, scheduled times, thumbnails, third-party content and credentials or other personal data. Sidebar labels may remain incidental if cleared. If review identifies a concern, withhold the image or obtain a clean authentic capture for separate approval. Never modify either original.

## 5. Workflow architecture

Initial labels for public copy are **Prepare → Schedule → Publish**, supported by the approved product description. **Import → Analyze → Approve → Schedule → Publish** is a candidate expansion. Confirm the entry method, whether analysis happens and what it does, where approval is required or optional, which action commits scheduling, where publishing occurs, and whether user choices create alternate paths. Verify against current product behavior, owner confirmation or a walkthrough before choosing labels and verbs. Treat this as a conceptual workflow, with no simulated live status or invented automation.

Use an ordered HTML list with short approved explanations. A small SVG behind the labels supplies decorative connectors and node accents. Use `aria-hidden` for redundant SVG, simple paths, normal static percentages and no SVG filters. Use normalized stroke lengths and a short dash-offset effect or reveal a narrow transform layer. Trigger once when approximately 20% of the workflow or a dedicated heading sentinel enters view. A sentinel avoids a threshold larger than a tall mobile section can reach. Sequence at the 60 ms beat using 220 ms connector intervals and one progressive highlight per stage. Keep at most two adjacent simple stroke accents active. On mobile, use a vertical list and a static rail or one brief state change. Reduced mode shows the complete rail or skips decorative SVG. If the visitor scrolls past mid-sequence or hides the tab, finish in a static state. Keep labels and explanatory text at full contrast throughout.

## 6. Micro-interaction decisions

Complexity and performance cost are estimates for these implementations. Full Motion includes proposed core items, with optional experiments kept outside the first implementation.

| Effect | Purpose and visible benefit | Complexity / cost | Accessibility and decision |
|---|---|---|---|
| Magnetic CTA | Suggest a small directional response near the primary action. | Medium / low per local positional update. | Disable for touch and reduced motion. Keep focus and hit area fixed. Keep as a prototype candidate. Compare with the standard 90 ms press. |
| Cursor-reactive card lighting | Add a sense of depth at one product frame edge. | Medium / medium if paint is bounded, high with area-wide gradients. | Fine-pointer-only, decorative, no impact on text contrast. Keep as a prototype candidate and measure visual gain and paint cost. |
| Animated borders | Draw attention to a change of active state. | Low / low for a short opacity or color change. | Keep a visible noncolor selection cue. Use on selected/focused states. Reject circulating border treatments. |
| SVG icon transitions | Show toggled or expanded state with a small geometric cue. | Low / low. | Pair with text and correct state semantics, hide redundant art from assistive tech. Use simple transform or stroke changes. |
| Navigation hover indicator | Clarify target and current section. | Low / low. | Visible keyboard focus and immediate touch feedback. Adopt a short underline. |
| Scroll progress indicator | Show reading position. | Low to medium / low with native transform, more if a polyfill is needed. | Decorative only and must not imply workflow progress. Reject for initial single-page scope, where the header already gives orientation. |
| Button press | Confirm activation. | Low / low. | Stable hit target. Instant reduced-motion state. Adopt 90 ms treatment. |
| Smooth accordion expansion | Clarify answer opening if abrupt appearance feels disruptive. | Medium / medium for height animation. | Keep native disclosure and immediate state/focus. Defer height animation. Retain chevron feedback and native content reveal. |
| Subtle parallax | Add depth to a small static brand accent. | Medium / low to medium on a small transform layer. | Full-only and native-timeline-gated, off by default for touch and reduced motion. Keep as a prototype candidate with a bounded range. |
| Masked section reveal | Mark an important chapter boundary. | Low to medium / low when movement is inside a small fixed clip. | Keep headings readable, skip if focus or zoom clips content. Limit to one short reveal or a decorative line. |
| Cinematic closing | Echo the opening and focus attention on the final action. | Low / low. | CTA is immediately usable. Adopt one short divider accent. Reject overlays or an outro that captures the viewport. |

## 7. Technology selection

| Technology | Fit | Recommendation |
|---|---|---|
| Native CSS animations and transitions | State feedback, fixed hero beats, opacity and transforms, media-based overrides. | Primary. Use one token set and component-local styles. |
| Web Animations API | Start, cancel or settle an interrupted transition with a handle. | Optional for the screenshot crossfade only if plain CSS and a small state handler fail the rapid-switch tests. |
| GSAP | Expressive imperative timelines and reusable sequencing for complex orchestration. Adds a third-party runtime and lifecycle work. | Evaluate when implementing advanced cinematic sequences. Adopt only if a specific approved scene shows a maintainability benefit over CSS or WAAPI and passes size and frame budgets. |
| GSAP ScrollTrigger | Coordinates trigger ranges and scrubbed motion. Includes capabilities that exceed the current native-scroll storyboard. | Evaluate during advanced sequence implementation if required choreography strains native timelines or simple triggers. Keep scroll input native and avoid pinning. |
| Native CSS scroll-driven animation | Links a small visual effect directly to scroll or view progress. | Optional progressive enhancement. Test the exact timeline and range features with feature detection. Static fallback and no polyfill. |
| Intersection Observer | Asynchronous visibility signals for one-shot entrances and offscreen handling. | Adopt one shared observer where needed. Use ordinary thresholds and avoid per-pixel progress callbacks. Skip enhancement if unavailable. |
| SVG animation | Clear bounded vector connections and status cues. | Adopt small inline SVG animated by CSS for the workflow. Use static paths for fallback. |

**Approved starting stack:** CSS transitions and keyframes, a small vanilla JS module for user state and lifecycle, one shared Intersection Observer, and lightweight inline SVG. This covers the approved design constraints with no third-party animation runtime. Native CSS scroll timelines and WAAPI are conditional enhancements. No React, Three.js, WebGL or smooth-scroll dependency has a demonstrated requirement.

References: [MDN scroll-driven CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) · [MDN Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [MDN Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) · [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [WAI tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) · [Web Vitals](https://web.dev/articles/vitals).

## 8. Adaptive motion and accessibility

| Mode | Selection | Experience |
|---|---|---|
| Full Motion | Proposed Auto default at a wide layout with a primary fine/hover pointer, if the OS allows motion. Explicit Full can request this configuration where effects fit, subject to the OS preference. | Hero sequence, on-entry accents, crossfade and SVG rail. Optional bounded scroll accent stays gated by exact feature support and measurement. |
| Lightweight Motion | Proposed Auto for narrow layouts, a coarse/nonhover primary pointer, or unavailable enhancement support. Also explicitly selectable. | Flat screenshots, up to 220 ms decorative effects, no pointer effects, no depth or parallax. Native scroll and simple state transitions. |
| Reduced Motion | System `prefers-reduced-motion: reduce` or explicit Reduced. Takes precedence when either calls for reduced motion. | Instant visual states, static product and workflow, native disclosures and no animated scrolling, mask travel, fades, depth or progress animation. |

Place a discreet, clearly labeled motion preference control in the footer with Auto, Full, Lightweight and Reduced choices. Auto selects one of the three motion configurations. Use only a local preference value, tolerate storage failures and update immediately on preference or relevant media changes. Auto uses layout and input affordance, which are proxies for suitability and say nothing about device power. Offer Lightweight for a slower laptop that otherwise qualifies for Full. Avoid device memory or CPU sniffing, persistent runtime profiling, identifiers and server telemetry for mode selection. Use current CSS feature support for individual effects. If no script runs, the document stays readable with static styling and the OS preference still applies to CSS.

Keep mode changes quiet. Finish or cancel active sequences and do not replay the hero when a preference changes. Use stable focus, a skip link, visible states without color alone, screen-reader names and captions, 320 CSS px reflow, 200% text zoom and appropriately sized touch targets. Native anchors retain browser behavior. Use live announcements sparingly for user-requested loading or errors. Captions, workflow content and navigation must remain usable with motion disabled, images unavailable or JavaScript disabled.

## 9. Performance budgets and lifecycle

| Measure | Proposed pass target |
|---|---|
| Reference frame pacing | On a 60 Hz integrated-GPU Windows laptop, at least 95% of sampled frame intervals at or below 20 ms during hero, showcase and workflow tests. Frame budget at 60 Hz is approximately 16.7 ms. Run Lightweight on real mobile against the same threshold where hardware permits. Drop optional effects first on a miss. |
| Main thread | Zero 50 ms or longer tasks attributable to motion during scripted input or scrolling in each trace. Target a p95 of at most 2 ms for motion callback work in active frames. Motion JS target at most 8 KiB gzip and zero third-party animation bytes. |
| Load experience | Lighthouse Performance median at least 95 using three cold-cache runs for mobile and desktop presets, with Accessibility also targeted at 95+. Lab LCP at most 2.5 s and CLS at most 0.10. No layout shifts attributable to motion. Where real usage data is available, track p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.10. No field measurement is assumed. |
| Showcase and hero artwork | Start with DESIGN.md's mobile Overview 60–150 KB and desktop 150–300 KB transfer targets. Hero never fetches masters. For the normal switcher, start at up to 1,120 px per raster on mobile and 2,240 px on desktop. Cap concurrent decoded source rasters at two during a swap. Two 2,240 × 1,030 rasters are about 18 MiB at four bytes/pixel before compositor overhead. Track layer churn and retention in traces. |
| Concurrent work | One large animated scene at a time, except two screenshot layers during one intentional swap. Allow up to two small decorative effects alongside it. No active decorative RAF, repeating timer or animation work while idle, hidden or offscreen. |

Animate transforms and opacity on small surfaces. Use layout-invariant wrappers and reserve image dimensions from first render. Avoid frequent layout reads and writes, track SVG paint bounds and keep filter, blur, clip and shadow effects small or static. Use responsive derivatives and defer nonessential requests. Decode new views before crossfading and avoid simultaneous decode of enlarged assets. Prefer browser-managed compositing. Use `will-change` only after a measured need, on a single bounded surface, for the duration of a transition.

An offscreen scene settles immediately if already running and does not start if the tab is hidden. A visibility change cancels pending RAF and decorative timers and settles/cancels transitions including optional CSS scroll-timeline effects via a motion state override. Restore stable styling on return without replaying elapsed scenes. Unobserve completed entrances when no further observation is needed. Cancel owned animations, clear timers and remove listeners on teardown using explicit cleanup or a shared abort signal. Handle page restoration without duplicate listeners. If a pointer experiment is ever enabled, sample only in its small hit region and schedule one RAF per input burst. End on leave, cancellation, hidden page or preference change. Keep continuous listeners and loops off the baseline.

**Testing conditions.** Use a production-equivalent local or explicitly approved test build, with cache, browser versions, refresh rate, build ID, OS, device model, GPU, viewport, DPR and throttle settings recorded. Use an Intel Iris Xe-class Windows laptop at 1366 × 768 and 60 Hz, a lower-tier integrated-graphics Windows machine if available, a real mid-range Android phone around 390 CSS px and iOS Safari for touch/browser coverage. Verify current Firefox and Chromium alongside Safari, plus breakpoints at 320, 390, 768, 1,024 and 1,440 CSS px. Capture three cold-cache Lighthouse runs per preset using unchanged Lighthouse default simulated throttling. Record the median and keep actual device frame traces separate from simulated Lighthouse results. For traces, repeat hero load, normal scroll through workflow, rapid tab switching, keyboard activation and tab hide/resume three times per relevant configuration. Include a slow/network-error test for images and a warm-cache rerun to isolate decode or sequencing cost.

## 10. Acceptance tests and implementation order

| Batch | Deliverable and pass condition |
|---|---|
| 1. Static foundation | Correct semantic content, cleared artwork, real links or approved omission, native scroll and responsive framing. Both approved screens and captions are reachable with JS off. Keyboard, zoom, touch and blocked-image flows work. Compare against DESIGN.md before adding motion. |
| 2. Tokens, modes and control feedback | Verify three configurations, system and explicit precedence, live preference changes, storage failure and fallback. Press, focus and navigation respond immediately. No decorative movement in Reduced. |
| 3. Hero and section accents | Cold-load and warm-load Full/Lightweight. Verify first-paint content, usable links during every beat, unchanged copy and artwork, and flat product by ~760 ms when ready. Deep links, late image decode and scrolling away skip the sequence or settle immediately. No focus clipping or layout shifts at test widths. |
| 4. Product switcher | Test mouse, touch and manual keyboard activation. Validate selected semantics and focus, rapid alternation, failed decode, responsive image fidelity and native scroll. Confirm only the current panel is exposed to assistive tech and measured performance passes. Verify enlargement by keyboard and touch, including close and focus return for a dialog. Prototype feature annotations and test their readability and accessibility. |
| 5. Verified workflow and closing | Confirm labels and flow against product behavior. Test static ordered list, once-only connectors, entry/exit, hidden tab and re-entry, mobile vertical layout and reduced behavior. Verify the closing CTA during its accent. |
| 6. Validation and optional effects | Run the performance and accessibility matrix, including screen readers such as NVDA and VoiceOver, rapid interaction, no-JS and blocked assets. Verify no animation overhead grows across 20 switches and three hide/resume cycles. Add optional effects one at a time only if each passes the same checks. Remove an effect or reduce its scope when it fails. |

### Risks and decisions requiring approval

- Review the alternative mask and the annotation prototype during implementation. The approved hero, switcher and accessible enlargement proceed through their acceptance tests.
- Clear full-resolution screenshot contents before public use. Confirm the public CTA destinations or approve omission. Retain Stage 0B's claim-validation gates.
- Confirm whether the public workflow remains Prepare → Schedule → Publish or can expand to the five-step candidate, supported by current product behavior.
- Validate the Auto defaults, real-device support and performance budgets. Prototype magnetic buttons, cursor-reactive lighting and subtle parallax individually before deciding which to ship.
- Main trade-offs are image sharpness versus transfer/decode cost, visual depth versus GPU layers, and continuous scroll effects versus reading comfort. The native plan leaves room for a small enhanced accent after measurement. Layout, reading and primary tasks have priority.

Stage 0C is documentation only. All acceptance tests and budgets describe future verification.

## Stage 5.2 implementation

The current opening runs for 1.93 seconds after wordmark decode. Three horizontal trails lead into a directional reveal using clipped wrappers and opposing transforms. The desktop curve pulse plays once. Pointer lighting is confined to a CSS hover on the logo. The one-shot SVG workflow shows a sample MP4 gaining metadata and moving through a schedule slot to publication. Full-screen pointer tracking, grain and animated noise were omitted.

The optional 168 px lens samples the original loopback-only PNG at 2.25x magnification. Pointer updates share one pending animation frame. Scrolling, resizing, Escape or hiding the page dismisses the lens. Reduced motion and touch retain full-view enlargement. Reference-device frame pacing requires a browser trace.

## Repeatable viewport reveals

The hero remains a fresh-load sequence. The existing observer starts each content reveal at 12% visibility and rearms it only after complete viewport exit. A finished reveal stays in its normal visible style while any part remains in view. Both directions share the same sequence, including the 950 ms screenshot entrances and the workflow. No visibility state is used to collapse content, and FAQ and screenshot controls keep their own interaction state. System reduced motion still disables the reveals. There is no separate Lightweight mode control in the current site.

## Stage 5.4.3 product accents

Desktop reveals add brief, aligned crops of the same responsive screenshot behind no overlay. Overview emphasizes Today's Cap, then Release Trends. Upload Queue steps through metadata, approval and schedule across three rows. The existing viewport observer runs and replays these sequences, and reduced motion and narrow viewports retain the base presentation. If screenshot layouts change, remeasure the normalized rectangles in src/showcase-accents.js.
