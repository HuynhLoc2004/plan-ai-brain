# Dynamic admin-first architecture

Load this reference only when choosing a greenfield stack or designing/administering mutable business content. For an existing project, preserve its supported stack and patterns unless measured constraints justify a recorded migration.

## Choose technology without trend chasing

1. Verify product journeys, team skills, delivery target, budget, expected traffic/data, SEO/realtime needs and compliance.
2. Recommend one maintained, typed stack and one fallback only when a real trade-off exists. Explain why the default fits and which threshold would change it.
3. Prefer a relational database for structured business/admin data, schema migrations, a server-side authorization boundary and object storage for media. Choose rendering strategy per route and user value.
4. Add cache/CDN, queue, search, realtime, analytics warehouse or distributed services only for a measured access pattern, latency/SLO, workload or failure requirement. Record ownership, cost and fallback.
5. A forward-looking product means excellent interaction, adaptable contracts and operability—not novelty for its own sake. Audit maintenance, security, accessibility, bundle/runtime cost and deployment support before adding libraries.

## Classify what admins own

Model mutable business data in a data source when relevant to the domain: navigation/menu trees; page sections and approved layout variants; banners/media; posts/categories; events with timezone, recurrence and capacity; scheduled/expiring announcements; products, variants, pricing and inventory; user status/profile/role assignments; SEO/locales; consented analytics dashboards and operational configuration.

Do not build unused modules merely to make a universal CMS. Start with the entities required by accepted journeys, then extend the same contracts. Admins may compose allowlisted block types and variants, not execute arbitrary HTML, JavaScript or database queries.

Keep component implementations, schemas, authorization policy, permission definitions, domain invariants, secrets and infrastructure in reviewed source/configuration. Feature flags exposed to admin must be typed, scoped and fail safely.

## Minimum content platform contract

- Stable IDs/slugs, typed/versioned page and block schemas, validation, referential integrity, locale and timezone rules.
- Draft → preview → review → publish/schedule → unpublish lifecycle where editorial risk warrants it.
- Version history and rollback; audit actor, action, timestamp and safe diff. Define retention.
- Deny-by-default RBAC plus tenant/resource ownership on every admin read/write action. Separate content editing, publishing, user administration and analytics permissions.
- Safe media pipeline: authenticated upload/library selection, type/size/dimension/malware checks, crop/focal point and responsive variants, locale-specific alt/caption, owner/source/license/consent/attribution/expiry metadata, object authorization, draft/publish state, usage references and cleanup.
- Sanitize rich text and embeds against stored XSS; encode output and enforce CSP where applicable.

Expose published content through bounded public read APIs or server rendering. Expose writes only through authenticated admin contracts with schema validation, optimistic concurrency/version checks and idempotency where retries matter. Add pagination/filter/sort bounds, transaction rules, migration/rollback and cache invalidation. Preview must bypass published caches without exposing drafts.

Admins choose approved media; the application must not silently call an image generator or replace an asset. Preserve version history and rollback, block deletion while referenced or provide an explicit replacement flow, and audit upload/edit/publish/archive. Enforce license/consent expiry and takedown where the domain requires it. Keep originals private when necessary, deliver optimized derivatives through signed or public URLs according to access policy, and never expose storage/admin credentials.

Analytics should answer accepted product/operations questions with a versioned event taxonomy, consent, data minimization and retention—not collect everything. Admin dashboards must state metric definition, timezone and freshness.

## Deliver as a thin vertical slice

Begin with one valuable entity or page: schema/migration → admin authorization and editor → preview/publish → public read path → cache invalidation → audit/rollback. Then repeat the proven pattern for menu, posts, events, announcements, catalog, users or analytics as the product requires.

Test schema/migrations; anonymous/forbidden/ownership boundaries; stored-XSS and unsafe upload cases; create/edit/concurrent edit; scheduled publish/unpublish; rollback; cache freshness; pagination/query bounds; responsive admin/public UI; accessibility; production build and one critical end-to-end journey. Record evidence and unresolved risks in the feature log.
