# Experience design

## Creative direction

Start from product meaning, audience, content hierarchy and desired emotion. Define one memorable metaphor and signature interaction. Select a fitting layout archetype rather than defaulting to centered hero + card grid + gradient/glass. Give pages distinct compositions while sharing semantic tokens and motion grammar. Record choices in DESIGN.

Before wireframes, propose at most three justified creative modes and recommend one. Use **traditional** for trust, speed and familiar task completion; **modern editorial/product** for clear hierarchy with restrained motion; **cinematic** for story, atmosphere and premium launches; **motion-led** when spatial continuity or live state is central; **video-led** when authentic footage demonstrates value; **experimental/spatial** when discovery and brand memorability outweigh convention; or a deliberate hybrid. Base the choice on users, task frequency, content supply, brand, devices, accessibility, delivery time and performance budget. If the user does not choose, record the recommended default and why. Do not equate “modern” with maximal effects.

Plan functionality before decoration. Create a compact matrix: user journey/feature → screen and data states → primary action → visual hierarchy → interaction/effect → admin-owned content source → mobile/reduced-motion fallback → acceptance test. Every effect must improve comprehension, continuity, feedback, emotion or storytelling; otherwise remove it.

## Motion and immersive UI

Use motion for hierarchy, continuity, spatial orientation and feedback. Define entry, scroll, page transition, loading, hover/focus/press and success/error choreography. “4D” means experiences responding over time/state. Favor transform/opacity; avoid scroll hijacking, endless ambient motion, layout thrash and interaction delay. Interactive 3D must lazy-load, cap DPR/particles, pause offscreen, dispose resources and provide reduced-motion/static 2D fallback.

For cinematic/video-led work, storyboard beats around the user journey rather than autoplay spectacle. Define source/aspect/crop, poster, captions/transcript, mute/control policy, preload strategy, responsive encodes, CDN delivery, lazy activation, error fallback and admin ownership. Never block the primary action on video. Honor reduced motion, data saver, low bandwidth and background-tab pause; avoid autoplay with sound. Treat all shipped media metadata and URLs as public.

“Break the grid” only where hierarchy remains scannable: use controlled overlap, asymmetry, depth, horizontal moments or scene transitions while preserving semantic reading order, focus order, touch targets, deep links and predictable primary navigation. Pair each unconventional composition with a conventional recovery path.

## Effect strategy catalog

Select effects by purpose, never by trend count:

- **Orientation and continuity**: route/view transitions, shared-element/layout morphs, anchored panels and progressive disclosure.
- **Attention and hierarchy**: staged reveal, masked media, typographic sequencing, spotlight/depth and restrained scroll-linked emphasis.
- **Direct manipulation**: drag, swipe, press, magnetic affordance, spring feedback and sortable/reorder motion; never hide keyboard controls.
- **Story and atmosphere**: cinematic scene beats, video chapters, parallax layers, camera moves, shader/particle accents and spatial audio only with explicit consent.
- **System feedback**: skeleton-to-content, optimistic state, progress, success/error recovery and live-data transitions that preserve context.
- **Brand expression**: authored SVG paths, morphs, Rive state machines, Lottie scenes, custom cursors only on fine pointers and one signature interaction.

Use native CSS, Web Animations and View Transitions first for small, platform-aligned effects. Use Motion for React/JavaScript/Vue gestures, layout, presence and scroll-linked component motion; GSAP/ScrollTrigger for justified complex timelines and responsive scroll choreography; Three.js/React Three Fiber for real-time 3D/WebGL; Rive for interactive authored vector state machines; Lottie for non-interactive authored vector playback. Consider framework-native transitions before adding a dependency. Never install multiple libraries that solve the same layer without evidence.

For each chosen library record exact feature used, existing alternative, framework/SSR support, maintenance/license, import and route bundle cost, lazy boundary, cleanup lifecycle and fallback. Prototype one representative scene and measure it before expanding. Pause offscreen/hidden work; avoid per-frame React state, layout reads mixed with writes, unbounded particles, oversized textures/video and duplicate animation loops.

## Cross-device art direction

Keep one project visual constitution—semantic color/type/spacing/depth/motion tokens, icon family, image treatment and component state rules—but allow different composition and choreography by capability. Desktop may use wider spatial scenes, hover/fine-pointer details and richer media; mobile should prioritize touch reach, vertical rhythm, short transitions, fewer simultaneous layers and explicit controls. Tablet/foldable and landscape are planned states, not scaled desktop.

Branch behavior from input, viewport, motion/data preferences and measured capability rather than user-agent labels. Preserve feature parity and content meaning; an effect may simplify or disappear, but the primary task cannot. Define mobile and desktop storyboards, asset crops, navigation model and performance budgets together so they feel related rather than accidentally inconsistent.

Create a visual consistency gate: every screen must use project tokens and approved components unless a recorded exception improves the journey. Validate font files/weights/fallbacks, glyph coverage, color contrast/state semantics, background/text pairing, icon family/viewBox/stroke, image crop/resolution/fallback and media licensing. Reject one-off colors, radii, shadows, animation easings or component variants that drift from the project language.

Mutable copy, navigation, page sections, media, posters, campaign timing and approved presentation variants should be admin-managed when the product requires change. Keep design-token schema, component behavior, permission policy and allowed block/variant definitions in reviewed source. Preview, validation, audit/version/rollback and cache invalidation are required for published visual content; never let content configuration create arbitrary CSS/JS or inaccessible color combinations.

## Library selection

Use the smallest proven stack from the catalog above. Install only what the project needs and pin one owner per animation layer. Check framework/SSR compatibility, maintenance, license, bundle/tree-shaking, lazy-loading and cleanup before adding a dependency. “Best” means best fit with measured quality for this project, not the longest global library list.

## Component and asset integrity

Use a coherent SVG icon family instead of mixed icons/emoji. Validate image/icon/font paths, aspect ratios, alt text, loading/error fallbacks and theme variants. Test normal, hover, focus-visible, active, disabled, loading, success, error and empty states. Verify forms, keyboard order, touch targets, clipping/overflow, z-index/portals, focus traps, autofill and long/localized content.

Run the production build and exercise every supported route, breakpoint and theme. Require zero app-caused console errors and zero failed font/icon/image requests. Confirm font MIME/CORS/preload/subsetting and fallback behavior; SVG `viewBox`, sizing, currentColor/theme and accessible names; asset base paths under nested routes/CDN; hydration and back/forward/deep-link behavior. Capture a representative visual-regression or screenshot smoke baseline for critical pages and component states.

## Performance and QA

Set route JS, media/font, LCP, CLS, INP and animation frame-time budgets before implementation. Test mobile/tablet/desktop/ultrawide, low-end hardware, slow network, reduced motion, keyboard/touch, page transitions, deep links, back/forward, refresh and all data states. Record evidence in the feature log; beauty without stable function is a failed acceptance criterion.
