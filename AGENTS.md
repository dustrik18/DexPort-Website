# AGENTS.md

## Karpathy-inspired coding guidelines

- Source: [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)
- Upstream file: [CLAUDE.md on main](https://github.com/multica-ai/andrej-karpathy-skills/blob/main/CLAUDE.md)
- Retrieved branch revision: [`2c606141936f1eeef17fa3043a72095b4765b9c2`](https://github.com/multica-ai/andrej-karpathy-skills/commit/2c606141936f1eeef17fa3043a72095b4765b9c2)
- Adaptation: The upstream instructions below are used as project guidance for Codex.

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.
## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.
## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.
## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.
The test: Every changed line should trace directly to the user's request.
## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```
Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

## DexPort-specific rules

### Engineering discipline

- Prioritize correctness, simplicity and maintainability.
- Avoid unnecessary dependencies and abstractions.
- Inspect existing files before making modifications.
- Work in small, independently verifiable implementation batches.
- Never perform unrelated refactoring.
- Never overwrite user assets.
- Establish measurable acceptance criteria before implementation.
- Never fabricate verification or test results.

### Design quality

- Deliver a premium, professionally designed website.
- Use Apple, Linear, Raycast and Nothing as quality benchmarks while keeping the design original.
- Preserve DexPort's authentic red-and-black brand identity.
- Preserve the original logo, wordmark and application screenshots.
- Treat the Google Stitch export as the initial design baseline.
- Avoid generic AI-generated aesthetics.
- Only showcase the Overview and Upload Queue tabs. Other application tabs are currently under development.
- Never invent product features, statistics, testimonials or security claims.

### Premium motion design

The website should eventually incorporate these motion techniques.

- Cinematic brand reveals
- Staggered typography animations
- Masked text transitions
- Scroll-driven product storytelling
- Subtle three-dimensional perspective effects
- Parallax effects
- Interactive screenshot transitions
- Animated workflow diagrams
- Magnetic buttons
- Cursor-reactive lighting
- Animated SVG icons
- Navigation micro-interactions
- Cinematic section transitions

Choreograph animations deliberately. Prefer CSS for simple animations and evaluate GSAP and ScrollTrigger for advanced sequences.

### Performance and compatibility

- Support low-end laptops and integrated graphics.
- Support mobile devices and different screen sizes.
- Target smooth 60 FPS animations where hardware permits.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary continuous rendering loops.
- Avoid scroll hijacking and artificial loading delays.
- Optimize images, fonts and JavaScript.
- Measure actual performance.
- Target Lighthouse scores of 95+ under documented testing conditions.

### Security and repository discipline

- Never expose credentials, API keys or OAuth tokens.
- Never use destructive Git commands without permission.
- Never install unnecessary dependencies.
- Never introduce paid services without approval.
- Never publish, push or deploy without explicit authorization.
- Keep the website independent of the DexPort desktop application.
