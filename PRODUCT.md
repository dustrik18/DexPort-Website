# DexPort product information and content architecture

Stage 0D · Approved product reference with Stage 0E initial-build decisions

## 1. Product identity and positioning

| Item | Owner-approved information |
|---|---|
| Product name | DexPort |
| Official motto | Your content, on autopilot! |
| Category | Windows desktop software for automated YouTube Shorts preparation, scheduling and uploading. |
| Audience | Content creators who want to simplify repetitive YouTube Shorts publishing workflows. |
| Brand | Premium red-and-black visual identity with the authentic textured DexPort wordmark and icon. |
| Approved visual scope | Only Overview and Upload Queue. Other application tabs remain under development and outside the public showcase. |

**Proposed positioning.** DexPort brings clip preparation, scheduling and uploading into one Windows desktop workflow for creators who publish YouTube Shorts. Lead with the publishing task and show the real app. The motto is the brand line. Supporting copy describes the scope without promising unattended publishing or a particular level of automation.

The product identity and broad category are confirmed by the owner in this stage. The two supplied screenshots were inspected as visual evidence. They establish which labels, controls and example states are visible in the captures. They cannot establish runtime behavior, defaults, implementation details or availability in a public release. No desktop build was run.

### Approved initial development build decisions · Stage 0E

- Preserve the exact official motto **Your content, on autopilot!**
- Use **Explore the app** as the primary functional CTA with a real link to the on-page product showcase.
- Defer public download links until the installer destination is confirmed. Defer GitHub links until the repository URL is confirmed.
- Use **Prepare → Schedule → Publish** as the initial public workflow. Keep **Import → Analyze → Approve → Schedule → Publish** as a candidate pending verification.
- Omit unverified pricing, licensing, release versions and system requirements.
- The existing Overview and Upload Queue screenshots may be used for local development. Keep uncleared originals and derivatives out of the public build. Public screenshot clearance is mandatory before deployment.

## 2. Capability inventory and verification

**Status key.** **Owner-reported** means the owner reported the capability during development. **Visual evidence** describes the UI apparent in the supplied Overview or Queue, including any limitations on what the visual establishes. **Requires confirmation** means a public capability claim needs evidence from the intended release build and owner sign-off. **Under development** is reserved for an explicitly unfinished item. **Not approved for public marketing** applies to specific claims and material held back at this stage. The statuses can overlap. Every inventory item below is owner-reported and needs release confirmation before it becomes a specific public feature claim.

| Capability | Supplied visual evidence | Requires confirmation / marketing treatment |
|---|---|---|
| Automated local folder monitoring | Overview shows “Start Monitoring” and “Watch for new clips.” Queue shows “Scan Folder.” | Confirm manual versus automatic start, eligible folders and operation while the app is closed. For now, describe only the visible monitoring control in approved imagery. |
| MP4 clip importing | Overview shows drag-and-drop/browse for MP4. Queue shows “Add Clips” and MP4 filenames. | Verify release import paths and accepted constraints. Proposed annotation may quote the visible MP4 prompt. |
| Gemini-powered video analysis | “Generate AI metadata” is visible. No Gemini provider, video analysis or model is identified by the capture. | Confirm provider, model, inputs, activation and availability. Hold provider and video-analysis claims. |
| AI-assisted metadata generation | Overview labels “Prepare Clips” with “Generate AI metadata.” Queue shows metadata and a prepared-metadata label. | Confirm generated fields, editing, review and when generation runs. Avoid attributing the visible examples to an AI result. |
| Clip preparation and approval | Overview and Queue show review and approval states. Queue includes preparation and approval controls. | Verify supported state transitions, review requirements and whether approval can be skipped or batched. A caption may identify visible states. |
| Google OAuth for YouTube | Overview shows an account area and “Sync YouTube.” The sign-in flow and OAuth mechanism are outside the capture. | Verify account setup and release OAuth flow. Hold authorization scope, verification and security claims. |
| Upload queue management | Upload Queue is visible with rows, status summaries, filters and actions. | Verify available actions and state behavior. “View clips and their status in Upload Queue” is safe as a description of the capture. |
| Scheduled publishing | Overview shows upcoming scheduled releases. Queue rows show schedule slots and actions. | Confirm what commits a schedule, time-zone rules, server versus app responsibilities and whether the PC must stay on. Example slots are not publication proof. |
| Instant uploading | Queue shows “Upload Now” for approved clips. | Confirm prerequisites, visibility outcome and release availability. Describe the button only if useful. Hold immediacy guarantees. |
| Duplicate upload prevention | No direct evidence in these views. | Confirm what counts as a duplicate, whether it is blocked or warned, and which entry paths are covered. Hold prevention guarantees. |
| Configurable daily upload limits | Overview shows “Today's Cap (IST)” and a sample count. The configuration UI is outside the approved views. | Confirm configurability, reset time, scope and what consumes the cap. Hold numeric defaults, limits and quota claims. |
| Upload history | Overview includes “Refresh upload history” and an incidental Upload History sidebar label. | Verify intended release support, data sources and retention. Keep the dedicated Upload History screen out of the showcase. |
| Retry and recovery mechanisms | Queue shows “Needs Attention,” including failed and uncertain categories. No retry or recovery mechanism is established. | Confirm manual/automatic retry, resume, reconciliation and failure handling. Hold specific recovery claims. |
| Automated file management | Folder shortcuts are visible for pending, uploaded and rejected clips. | Confirm automatic actions, triggers, paths and default behavior. Hold claims about archiving or movement. |
| Dry-run functionality | No direct evidence in the approved views. | Confirm availability and which actions are simulated or still occur. Hold public claims pending verification. |
| Local desktop operation | The two captures depict the DexPort desktop interface. | Use the approved Windows desktop description. Confirm which operations run locally or contact external services. Hold offline, local-only and “no data leaves your device” claims. |
| User-provided API credentials | No direct evidence in the approved views. | Confirm credential types, who provides each, and approved setup, storage and revocation guidance. Hold detailed credential and encryption claims. Public pages must never request or expose actual keys or tokens. |

The owner identifies tabs other than Overview and Upload Queue as **under development** for the purposes of the public site. Their labels can appear incidentally within a cleared original screenshot. Do not feature, annotate or link to those tabs. The release maturity of the individual capabilities remains unclassified until the owner confirms it. Detailed marketing claims marked for hold above are **not approved for public marketing** in this draft.

## 3. Publishing workflow

**Approved initial public sequence:** **Prepare → Schedule → Publish**. It reflects the approved high-level category and does not prescribe a single path.

**Conceptual sequence under review:** **Import → Analyze → Approve → Schedule → Publish**. Treat this as one possible scheduled path. Import may start manually or through reported folder monitoring. Analysis and approval may depend on the clip, setup or release behavior. The Queue shows both schedule information and an “Upload Now” control. Verify the relationship between those paths before publishing a branch or implying a clip can skip scheduling.

| Step | Product-owner confirmation needed |
|---|---|
| Import | Confirm supported manual and monitored entry paths, accepted media and whether detected clips automatically enter the queue. |
| Analyze | Confirm whether and when Gemini processes video or other inputs, credential requirements, fields generated, and what happens when analysis is skipped or fails. |
| Approve | Confirm prerequisites, review/edit behavior, whether approval is required, and which states can be approved individually or in bulk. |
| Schedule | Confirm slot selection and commit behavior, time zone, limits, and when YouTube receives the scheduled upload. |
| Publish | Confirm the difference between uploading and public release, privacy or visibility behavior, immediate versus scheduled routes, PC uptime requirements and recovery after failure. |

Until verified, use plain-language stage copy without arrows that imply a required sequence, per-clip status promises or behavior shared by all release configurations. The diagram may use arrows to illustrate the typical scheduled path if its caption makes that scope clear.

## 4. Approved visuals and publication privacy

| Asset | Role | Visible material to clear |
|---|---|---|
| `assets/DexPort_Overview_4x.png` | Overview hero and switcher | Channel display name, handle and avatar, apparent account/channel association, daily cap and example counts, release-trend values, local-folder shortcuts and incidental labels for unfinished views. The captured upcoming-release table is empty. |
| `assets/DexPort_Upload_Queue_4x.png` | Upload Queue switcher | The same profile area, video titles, source MP4 filenames, creator/game tags, description excerpts, thumbnails, clip lengths, approval states and dated schedule slots labeled IST. Review the relationship between visible creator names and filenames as well as rights to thumbnails and third-party content. |
| `assets/DexPort_Logo_HighRes.png`, `assets/DexPort_Textured_Icon.png` | Approved brand artwork | Preserve original artwork and textured edges. Keep the authentic proportions when deriving responsive assets. |

Review the full-resolution pixels and file metadata of both screenshots before making public files, including enlarged views and any share card. The rendered captures expose account and queue details, even at downscaled sizes. Do not repeat identifying values in captions, alt text, annotations, filenames or marketing copy. Treat example caps, queue totals and dates as captured data. Review any account identifiers, credentials, local paths and private metadata that might only appear on enlargement.

**Recommended public version.** Make fresh, authentic captures of the same two screens in a demo workspace with public-safe profile art, owned sample clips, neutral names and illustrative schedules, then submit them for separate approval. If a new capture is impractical, obtain approval for visibly and irreversibly redacted derivatives of these originals. Apply redaction to pixels and strip unneeded metadata before encoding. CSS overlays or a cropped viewport leave the underlying image retrievable. Generate all responsive sizes and the enlarger from the same cleared source. Keep both current originals intact. No derivative was created in Stage 0D.

## 5. Approved factual language and proposed website copy

The owner-approved name, exact motto, Windows desktop category, target creator audience and showcase scope may be used as factual inputs. Use the approved motto and primary CTA from Section 1. The remaining section copy and annotations are editorial proposals. “Explore the app” links to the on-page showcase. Destination-dependent copy is explicitly gated.

| Area | Proposed public copy |
|---|---|
| Navigation | Product · Workflow · FAQ. Add **Download** only when its section links to an approved release. |
| Hero heading | **Your content, on autopilot!** |
| Hero support | DexPort is a Windows desktop app for preparing, scheduling and uploading YouTube Shorts. |
| Hero CTA | **Explore the app**. Consider **Download for Windows** only after its installer destination and public release are confirmed. |
| Product introduction | **A desktop workflow for YouTube Shorts.** Bring clip preparation, scheduling and uploads together as you plan what to publish. |
| Interactive showcase | **Inside DexPort.** Tabs **Overview** and **Upload Queue**. Overview caption “See clip preparation and upcoming releases at a glance.” Upload Queue caption “See clips, approval status and schedule details in one queue.” Enlargement labels **Enlarge Overview screenshot** and **Enlarge Upload Queue screenshot**. |
| Feature annotation prototypes | **Import Clips** · “The Overview includes an area for dropping or browsing for MP4 clips.” **Queue status** · “The queue groups clips by their current status.” Use after checking the cleared capture and the intended release. |
| Automated workflow | **From clip to published Short.** **Prepare** your clips for upload. **Schedule** the Shorts you plan to publish later. **Publish** to YouTube through DexPort. Present as a typical scheduled workflow. |
| Key capabilities | **Prepare clips.** Bring clips into the publishing workflow. **Manage the queue.** See which clips are waiting and where they stand. **Plan releases.** Schedule Shorts for later publishing. Keep feature-specific details behind the verification gate in Section 2. |
| System compatibility | **Built for Windows.** DexPort is a Windows desktop app. Add supported versions, architectures and requirements only when verified. Omit an empty specification table. |
| Getting started | **Get started with DexPort.** “Explore Overview and Upload Queue to see how the desktop workflow is organized.” Once setup is verified, replace this with a link labeled **Windows setup guide**. Document account connection, required credentials and first import only after testing those steps. |
| FAQ | **What is DexPort for?** Preparing, scheduling and uploading YouTube Shorts from a Windows desktop app. **Which platform is DexPort built for?** Windows. **What can I see in the product preview?** The Overview and Upload Queue screens. Add version, credentials and release answers only after confirmation. |
| Download section | When an installer is cleared, use **Download DexPort for Windows** and link to the approved installer or release page. Publish compatibility or package details only if verified. Omit the section and its navigation link until the destination is ready. |
| Final CTA | **See the DexPort workflow** before download availability. Once the installer is public, use **Download for Windows** and route to the approved download path. |
| Footer | **DexPort** · Product · Workflow · FAQ · **Motion preference**. Add release and policy links only when their destinations are available and approved. |

## 6. Unverified and prohibited claims

| Pending area | Required evidence or decision |
|---|---|
| Release version and date | Owner-approved release identifier and publication timing. No version number, release date or “available now” before clearance. |
| Download URL, installer size and signing | Approved working destination, exact published artifact and measured size, and verification of signing status. |
| Supported Windows versions and minimum system requirements | Release-build compatibility tests covering versions, architecture, storage and other minimums. |
| Pricing and licensing | Owner-approved prices and terms, including any user costs that need disclosure and the actual distribution license. |
| GitHub repository URL | Approved public repository and verified link. Hold open-source, public issue tracker, release notes and checksums promises until substantiated. |
| Encryption guarantees and credential handling | Verified storage and transport behavior, access/revocation instructions and approved security language. |
| User statistics, testimonials and performance benchmarks | Documented sources and methodology, permissions for testimonials and approved reporting. Website performance targets are internal acceptance criteria. |
| YouTube API quota guarantees | Verified quota and credential model for the actual release. Do not promise unlimited uploads or guaranteed capacity. |
| Affiliation | Never imply official affiliation, approval, sponsorship or endorsement by YouTube or Google. Use service names only to describe verified relationships to the workflow. |

Retire unsupported Stitch placeholders from public copy during implementation, including the prototype version, exact Windows build and disk requirement, signed installer, open-source and checksums claims, and encrypted-local wording. Refer to DESIGN.md for the complete audit.

## 7. Release prerequisites and owner decisions

1. **Confirm the release scope.** Walk through the intended build and record verification for each feature proposed for marketing. Agree on the public workflow, optional steps, instant-upload branch and what scheduling and publishing mean in the release.
2. **Approve setup and compatibility.** Test the support matrix and the first-run flow, then clear terminology for sign-in, APIs, data handling and permissions. Remove unsupported claims from proposed copy before public use.
3. **Clear public artwork.** Choose between clearance of the current captures, fresh authentic demo captures or approved pixel-redacted derivatives. Approve the enlarged assets and the annotation details separately. Keep public presentation to the two approved tabs.
4. **Approve the release path.** Confirm readiness, distribution links, release version and date, size and signing disclosures, licensing, pricing, and any GitHub or support links to display. If a destination is unavailable, approve omission and use the on-page showcase CTA.
5. **Review the final website.** Approve copy and claims against the release build and ensure live links, screenshot fallbacks, motion modes, keyboard use, performance and responsive behavior pass the tests in DESIGN.md and MOTION.md. Public deployment requires explicit authorization.

Stage 0D is a documentation stage. No product or website implementation, public release verification or runtime testing was performed.
