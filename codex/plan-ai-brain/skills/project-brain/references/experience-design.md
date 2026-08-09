# Experience design

## Creative direction

Start from product meaning, audience, content hierarchy and desired emotion. Define one memorable metaphor and signature interaction. Select a fitting layout archetype rather than defaulting to centered hero + card grid + gradient/glass. Give pages distinct compositions while sharing semantic tokens and motion grammar. Record choices in DESIGN.

## Motion and immersive UI

Use motion for hierarchy, continuity, spatial orientation and feedback. Define entry, scroll, page transition, loading, hover/focus/press and success/error choreography. “4D” means experiences responding over time/state. Favor transform/opacity; avoid scroll hijacking, endless ambient motion, layout thrash and interaction delay. Interactive 3D must lazy-load, cap DPR/particles, pause offscreen, dispose resources and provide reduced-motion/static 2D fallback.

## Library selection

Use native CSS/Web Animations for lightweight cases; Motion/Framer Motion for component and route transitions; GSAP for complex justified timelines; Three.js/React Three Fiber for real 3D; Rive/Lottie for authored vector scenes. Install only what the project needs. Check framework/SSR compatibility, maintenance, license, bundle/tree-shaking and lazy-loading before adding a dependency.

## Component and asset integrity

Use a coherent SVG icon family instead of mixed icons/emoji. Validate image/icon/font paths, aspect ratios, alt text, loading/error fallbacks and theme variants. Test normal, hover, focus-visible, active, disabled, loading, success, error and empty states. Verify forms, keyboard order, touch targets, clipping/overflow, z-index/portals, focus traps, autofill and long/localized content.

Run the production build and exercise every supported route, breakpoint and theme. Require zero app-caused console errors and zero failed font/icon/image requests. Confirm font MIME/CORS/preload/subsetting and fallback behavior; SVG `viewBox`, sizing, currentColor/theme and accessible names; asset base paths under nested routes/CDN; hydration and back/forward/deep-link behavior. Capture a representative visual-regression or screenshot smoke baseline for critical pages and component states.

## Performance and QA

Set route JS, media/font, LCP, CLS, INP and animation frame-time budgets before implementation. Test mobile/tablet/desktop/ultrawide, low-end hardware, slow network, reduced motion, keyboard/touch, page transitions, deep links, back/forward, refresh and all data states. Record evidence in the feature log; beauty without stable function is a failed acceptance criterion.
