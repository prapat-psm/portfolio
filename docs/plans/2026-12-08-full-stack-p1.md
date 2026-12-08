# Full Stack Showcase (P1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the home page and /projects say "full stack" at a glance: a featured full stack project in the hero, stack layers on projects with a filter, an editable availability note and CTA, social links, and SEO that reads from the Profile global.

**Architecture:** Everything editable lives in Payload: new fields on the `profile` global and a `layers` field on `projects`, shipped in one migration. Pure helpers in `libs/` turn CMS data into typed view models with defaults (same pattern as `libs/profile.ts getHeroContent`). Server components read via `libs/data.ts`; client components only for filtering and animation.

**Tech Stack:** Next.js 16 App Router, Payload 3.90 (Postgres), Tailwind, motion, vitest.

**Spec:** `/mnt/project-files/plans/2026-12-08-full-stack-showcase.md` (P1 rows 1-5)

## Global Constraints

- 8-bit palette, `Press Start 2P` / `Pixelify Sans`, pixel borders (`pixel-tag` box-shadow) on every new element (AGENTS.md).
- Cache with `unstable_cache` + tags only; no `'use cache'`.
- `'use client'` only for interaction (filter chips, hero animation).
- Every CMS field is optional for the site: empty → default, so no section renders empty or broken.
- Schema changes go through `/schema-change`: one migration `full_stack_p1`, generated against a prod-like DB (migrate the 4 existing migrations first). Answer drizzle prompts with "create" for new tables (rename crashes, see memory).
- Links typed by editors may only be `/…` (internal), `https://…`, `http://…` or `mailto:…`. No `javascript:`.
- No AI attribution in commits or PR.

## Review Focus

1. **Vercel preview before the migration:** previews read the prod DB without new columns. `getProfile` already returns null on error; `getProjects` must also degrade (return `[]` and log) instead of failing the build. Test in Task 2.
2. **Featured project deleted or unpublished:** relation becomes null → hero shows no card, no crash. Test in Task 4.
3. **Project with no layers:** shows under "All" only, never under "Full stack", card renders without layer tags. Test in Task 2.
4. **External CTA / social URL:** opens in a new tab with `rel="noopener noreferrer"`, internal `/contact` uses `TransitionLink` via `Button`. Test in Task 3.
5. **JSON-LD with quotes or `</script>` in CMS text:** serialized safely (escape `<` as `<`). Test in Task 5.

---

### Task 1: Schema: Profile and Projects fields + migration

**Files:**
- Modify: `globals/Profile.ts`, `globals/Profile.test.ts`
- Modify: `collections/Projects.ts`; Create: `collections/Projects.test.ts`
- Modify: `libs/validators.ts`, `libs/validators.test.ts` (create if missing)
- Modify: `libs/data.ts` (`RELATION_QUERY.populate.projects`)
- Create: `migrations/<ts>_full_stack_p1.ts/.json`; Modify: `payload-types.ts`

**Interfaces:**
- Produces: `validateLinkHref(value: unknown): true | string` (allows empty, `/path`, `http(s)://`, `mailto:`).
- Produces: `PROJECT_LAYERS = ["frontend","backend","database","infra","testing"] as const`, `type ProjectLayer` in `libs/project-layers.ts` (constants only in this task).
- Profile fields (Hero tab): `availabilityNote` text; `cta` group `{ label: text, href: text (validateLinkHref) }`; `featuredProject` relationship → `projects` (single); new tab "Links": `socials` array (max 5) `{ platform: select github|linkedin|email|x|website (required), url: text required, validateLinkHref }`.
- Projects field: `layers` select `hasMany`, options from `PROJECT_LAYERS` with labels Frontend, Backend / API, Database, Infra / DevOps, Testing; sidebar.
- `RELATION_QUERY.populate.projects = { title: true, slug: true, shortDescription: true, layers: true }`.

- [ ] **Step 1: Failing tests**: Profile test asserts the 4 new fields by name/type (`featuredProject` → `{ type: "relationship", relationTo: "projects" }`, `socials` → `{ type: "array", maxRows: 5 }`); Projects test asserts `layers` → `{ type: "select", hasMany: true }` with option values equal to `PROJECT_LAYERS`; validator test: `"/contact"`, `"https://x.dev"`, `"mailto:a@b.co"`, `""` → `true`; `"javascript:alert(1)"`, `"contact"`, `"//evil.com"` → string.
- [ ] **Step 2:** `npx vitest run globals collections libs/validators.test.ts` → FAIL.
- [ ] **Step 3:** Implement fields and `validateLinkHref`.
- [ ] **Step 4:** Tests PASS; `npm run gen`.
- [ ] **Step 5:** Prod-like DB: fresh DB, `NODE_ENV=production npx payload migrate`, seed one profile row + one project, then `npm run migrate:create full_stack_p1` (answer "create"). Read the SQL: only `ADD COLUMN` / `CREATE TABLE` (`profile_socials`, `projects_layers`, rels for `featuredProject`), no DROP. `migrate` → `migrate:down` → `migrate` keeps the seeded rows.
- [ ] **Step 6: Commit** `Add Profile CTA, availability, socials, featured project and project layers`

### Task 2: Project layers helpers + /projects filter

**Files:**
- Modify: `libs/project-layers.ts`; Create: `libs/project-layers.test.ts`
- Modify: `libs/data.ts` (`getProjects` safe wrapper), `components/Projects/ProjectList.tsx`, `components/Projects/ProjectCard.tsx`
- Create: `components/Projects/LayerFilter.tsx`, `components/Projects/ProjectList.test.tsx`

**Interfaces:**
- Consumes: `PROJECT_LAYERS`, `ProjectLayer` (Task 1).
- Produces: `type LayerFilter = "all" | "fullstack" | ProjectLayer`; `isFullStack(layers?: ProjectLayer[] | null): boolean` = has `frontend` AND (`backend` OR `database`); `filterProjects<T extends { layers?: ProjectLayer[] | null }>(projects: T[], filter: LayerFilter): T[]`; `LAYER_LABELS: Record<ProjectLayer, string>`; `availableFilters(projects): LayerFilter[]` (only filters with ≥1 match, `"all"` first, `"fullstack"` second when any).
- `getProjects()` keeps its signature; on error logs and returns `[]` (cached function renamed `getCachedProjects`, same pattern as `getProfile`).

- [ ] **Step 1: Failing tests**: `isFullStack(["frontend","backend"])` true, `(["frontend"])` false, `(null)` false; `filterProjects(list,"fullstack")` returns only full stack ones; a project with `layers: null` appears only for `"all"`; `availableFilters` hides empty filters; ProjectList (renderToStaticMarkup) shows filter chips only when `availableFilters().length > 2`, and ProjectCard renders layer tags.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement helpers; `LayerFilter` is a client chip row (`role="radiogroup"`, each chip `role="radio"` `aria-checked`, `pixel-tag`); `ProjectList` holds `filter` state, resets `visible` on change. Card shows layer labels as small `pixel-tag`s.
- [ ] **Step 4:** Tests PASS.
- [ ] **Step 5: Commit** `Show project stack layers and add a Full stack filter`

### Task 3: Hero CTA, availability note and social links

**Files:**
- Modify: `libs/profile.ts`, `libs/profile.test.ts`
- Modify: `components/Theatre/Information.tsx`, `components/Theatre/Information.test.tsx`
- Create: `components/SmartLink.tsx` (+ test); Modify: `components/Footer/index.tsx`

**Interfaces:**
- Produces in `HeroContent`: `availabilityNote: string | null` (default `null`), `cta: { label: string; href: string }` (default `{ label: "Contact", href: "/contact" }`), `socials: { platform: SocialPlatform; url: string }[]` (default `[]`, invalid hrefs dropped via `validateLinkHref`).
- Produces: `SmartLink({ href, children, className })`: internal `/…` → `TransitionLink`; otherwise `<a target="_blank" rel="noopener noreferrer">` (`mailto:` without `target`).
- Footer becomes async server component reading `getProfile()` → socials row.

- [ ] **Step 1: Failing tests**: `getHeroContent` defaults for the 3 new keys; CMS CTA with only label keeps default href; social with `javascript:` URL dropped. Information renders the availability note only when set, the CTA label, and an external CTA with `rel="noopener noreferrer"`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Availability note sits next to the badge (same row, `text-xs text-on-surface-variant`). Social links: text labels (GitHub, LinkedIn, Email, X, Website) in `pixel-tag`s after the resume link, `aria-label` with platform.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `Make hero CTA, availability and social links editable`

### Task 4: Featured full stack project card in the hero

**Files:**
- Create: `libs/featured-project.ts` (+ test), `components/Theatre/FeaturedProject.tsx` (+ test)
- Modify: `components/Theatre/index.tsx`, `components/Theatre/Information.tsx`, `components/Projects/ProjectList.tsx`

**Interfaces:**
- Consumes: `LAYER_LABELS` (Task 2), populated `profile.featuredProject` (Task 1).
- Produces: `getFeaturedProject(value: unknown): FeaturedProject | null` with `type FeaturedProject = { title: string; slug: string; summary: string | null; layers: ProjectLayer[] }` (null for id-only, missing, or no slug).
- Card links to `/projects?open=<slug>`; `ProjectList` opens that project's dialog on mount by reading `window.location.search` in `useEffect` (keeps the page static).

- [ ] **Step 1: Failing tests**: `getFeaturedProject(null)`, `(5)`, `({ title: "x" })` → null; populated → typed object; card renders title, "Featured full stack project" label, layer tags and the `?open=` href; ProjectList with `?open=slug` opens the dialog (jsdom test with `window.history.replaceState`).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement; card is a pixel-bordered `SmartLink` under the description, animated as one more `itemVariants` child.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `Add featured full stack project card to the hero`

### Task 5: SEO from Profile (metadata + JSON-LD Person)

**Files:**
- Create: `libs/seo.ts` (+ test), `components/PersonJsonLd.tsx`
- Modify: `app/(app)/layout.tsx` (`metadata` → `generateMetadata`)

**Interfaces:**
- Consumes: `getProfile`, `getHeroContent`.
- Produces: `buildSiteMetadata(hero: HeroContent): { title: string; description: string }` → title `"${hero.name} · ${hero.badge}"`, description = first sentence of `hero.description` (≤ 160 chars); `buildPersonJsonLd(hero: HeroContent, siteUrl: string): object` with `@type: "Person"`, `name: "Prapat Prapatsornmanu"`, `jobTitle: hero.badge`, `knowsAbout: hero.stack`, `sameAs: http(s) socials`, `url: siteUrl`; `serializeJsonLd(data: object): string` escapes `<`.

- [ ] **Step 1: Failing tests**: title with defaults = `"Prapat · Senior frontend developer"`; description ≤ 160 chars; `sameAs` excludes `mailto:`; `serializeJsonLd({ a: "</script>" })` contains no `</script>`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement; keep `openGraph`/`twitter` images; `title.template` stays `%s | ${title}`.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `Read site title and JSON-LD Person from the Profile global`

### Task 6: Verify and ship

- [ ] `/verify`: `npm run lint && npx tsc --noEmit && npm test && npm run build` all green.
- [ ] Build once against a DB **without** the new migration (`migrate:down`, `rm -rf .next`, `VERCEL_ENV=preview npm run build`): `/` and `/projects` still prerender.
- [ ] Screenshots (desktop 1440 + mobile 390, deviceScaleFactor 2) of `/` with featured card, CTA, availability, socials, and `/projects` with the Full stack filter → `/mnt/project-files/review/full-stack-p1/`.
- [ ] PR with migration name, the preview note, and screenshots.
