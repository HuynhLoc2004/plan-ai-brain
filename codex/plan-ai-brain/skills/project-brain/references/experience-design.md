# Experience design

## Creative direction

Start from product meaning, audience, content hierarchy and desired emotion. Define one memorable metaphor and signature interaction. Select a fitting layout archetype rather than defaulting to centered hero + card grid + gradient/glass. Give pages distinct compositions while sharing semantic tokens and motion grammar. Record choices in DESIGN.

Do not mechanically arrange header → banner → sections. Derive navigation and composition from the accepted user journey, brand, content density and device context. Spatial/contextual navigation, editorial rhythm, layered scenes, split timelines or asymmetric modules are valid when core actions stay discoverable. Learn from the saved plan and explicit user feedback, not generic visual trends. Preserve a clear fast fallback when novelty, motion or media would harm comprehension or performance.

Default to human/brand-authored photography, illustration, video and graphic systems supplied or selected through the product's media workflow. Do not generate images merely to fill space, and never bulk-fill a site with stylistically inconsistent synthetic imagery. Image generation is opt-in only after explicit user direction and must still pass source/rights, disclosure, brand and visual QA. Remove needless “AI-powered”, sparkle/robot motifs, prompt-like copy and generator badges when AI is not a user-facing feature; retain any attribution or synthetic-media disclosure required by platform, license, policy or law. Use intentional empty/abstract states while waiting for approved media rather than deceptive final-looking placeholders.

## Locale and theme coherence

Use one typed/keyed message catalog per supported locale. Cover routes, navigation, forms, placeholders, help text, validation/server-error mapping, dialogs, notifications, metadata, alt text and accessible names; never leave mixed-language fragments. Review grammar and product terminology with an appropriate human/native source when correctness matters. Test missing-key fallback, plural/date/number/currency rules, text expansion, long words, RTL when supported, line breaks and every mobile/desktop flow. Load fonts with verified glyph coverage and deliberate fallbacks; do not shrink text until unreadable to hide translation overflow.

Express light/dark/high-contrast through semantic tokens rather than per-component overrides. Apply saved/system theme before first paint, keep user choice scoped correctly, update browser chrome/assets, and avoid hydration flashes. Theme and locale changes must update the complete app shell and current route atomically, preserve focus/state where safe and use short transitions that respect reduced motion.

## Motion and immersive UI

Use motion for hierarchy, continuity, spatial orientation and feedback. Define entry, scroll, page transition, loading, hover/focus/press and success/error choreography. “4D” means experiences responding over time/state. Favor transform/opacity; avoid scroll hijacking, endless ambient motion, layout thrash and interaction delay. Interactive 3D must lazy-load, cap DPR/particles, pause offscreen, dispose resources and provide reduced-motion/static 2D fallback.

## Library selection

Use native CSS/Web Animations for lightweight cases; Motion/Framer Motion for component and route transitions; GSAP for complex justified timelines; Three.js/React Three Fiber for real 3D; Rive/Lottie for authored vector scenes. Install only what the project needs. Check framework/SSR compatibility, maintenance, license, bundle/tree-shaking and lazy-loading before adding a dependency.

## Component and asset integrity

Use a coherent SVG icon family instead of mixed icons/emoji. Validate image/icon/font paths, aspect ratios, alt text, loading/error fallbacks and theme variants. Test normal, hover, focus-visible, active, disabled, loading, success, error and empty states. Verify forms, keyboard order, touch targets, clipping/overflow, z-index/portals, focus traps, autofill and long/localized content.

For each public media asset, verify owner/source, license or consent, allowed use/territory/expiry when relevant, editorial context, alt text, focal crop and responsive variants. Do not strip required attribution or provenance metadata. Reject watermarks, fake logos, malformed text/hands/faces, repeated stock clichés, mismatched perspective/lighting and assets that make the interface look machine-assembled.

Run the production build and exercise every supported route, breakpoint and theme. Require zero app-caused console errors and zero failed font/icon/image requests. Confirm font MIME/CORS/preload/subsetting and fallback behavior; SVG `viewBox`, sizing, currentColor/theme and accessible names; asset base paths under nested routes/CDN; hydration and back/forward/deep-link behavior. Capture a representative visual-regression or screenshot smoke baseline for critical pages and component states.

## Performance and QA

Set route JS, media/font, LCP, CLS, INP and animation frame-time budgets before implementation. Test mobile/tablet/desktop/ultrawide, low-end hardware, slow network, reduced motion, keyboard/touch, page transitions, deep links, back/forward, refresh and all data states. Record evidence in the feature log; beauty without stable function is a failed acceptance criterion.
