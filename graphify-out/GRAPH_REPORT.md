# Graph Report - Wazimu-Portfolio  (2026-11-24)

## Corpus Check
- 55 files · ~40,288 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 1, .webmanifest 1, .css 1)

## Summary
- 318 nodes · 812 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `16fa4410`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeLink
- Ten article briefs
- meta.ts
- package.json
- Tricreta Portfolio — Reinhard Bonke
- generate-seo.mjs
- problems.ts
- Credentials.tsx
- compilerOptions
- App
- route.ts
- Changelog
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `App()` - 31 edges
2. `routeLink()` - 27 edges
3. `lucide-react` - 23 edges
4. `PageShell()` - 21 edges
5. `pathFor` - 18 edges
6. `react` - 17 edges
7. `site` - 16 edges
8. `motion` - 16 edges
9. `headFor()` - 15 edges
10. `Ten article briefs` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Findable by search engines and AI assistants` --references--> `Service`  [INFERRED]
  CHANGELOG.md → src/data/services.ts
- `App()` --calls--> `Method()`  [EXTRACTED]
  src/App.tsx → src/components/Method.tsx
- `Props` --references--> `SolvedProblem`  [EXTRACTED]
  src/components/ProblemDetail.tsx → src/data/problems.ts
- `Props` --references--> `SolvedProblem`  [EXTRACTED]
  src/components/WorkPage.tsx → src/data/problems.ts
- `Props` --references--> `SolvedProblem`  [EXTRACTED]
  src/components/WorkShot.tsx → src/data/problems.ts

## Import Cycles
- None detected.

## Communities (15 total, 3 thin omitted)

### Community 0 - "routeLink"
Cohesion: 0.12
Nodes (25): lucide-react, motion, react, react-icons, Props, Capability(), StackChip(), Method() (+17 more)

### Community 1 - "Ten article briefs"
Cohesion: 0.06
Nodes (29): AI visibility playbook, Measurement, On Wikipedia — a reality check, Priority 1 — LinkedIn (do this first, this week), Priority 2 — Google Business Profile (free, 20 minutes, 1–3 days to verify), Priority 3 — GitHub as a landing page, Priority 4 — Communities (the highest-ceiling, slowest-burn item), Priority 5 — YouTube (+21 more)

### Community 2 - "meta.ts"
Cohesion: 0.11
Nodes (33): findProblem(), findService(), absoluteUrl(), analytics, sameAs, verification, render(), RenderedPage (+25 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (38): dependencies, lucide-react@^0.546.0, motion@^12.23.24, react@^19.0.0, react-dom@^19.0.0, react-icons@^5.6.0, @tailwindcss/vite@^4.1.14, vite@^6.2.0 (+30 more)

### Community 4 - "Tricreta Portfolio — Reinhard Bonke"
Cohesion: 0.13
Nodes (15): Assets, Build, Content, Deployment (Cloudflare Pages), Documentation, Lint, Notes, Pages (+7 more)

### Community 5 - "generate-seo.mjs"
Cohesion: 0.12
Nodes (23): AI_AGENTS, dist, llmsFullTxt(), llmsTxt(), main(), plain(), robotsTxt(), root (+15 more)

### Community 6 - "problems.ts"
Cohesion: 0.16
Nodes (26): CategoryBadge(), Props, ProblemDetail(), Props, ProblemIndex(), Avatar(), Card(), Testimonials() (+18 more)

### Community 7 - "Credentials.tsx"
Cohesion: 0.53
Nodes (4): CertificateFigure(), Credentials(), Credential, credentials

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules, jsx, lib, module (+9 more)

### Community 9 - "App"
Cohesion: 0.13
Nodes (31): App(), useDocumentHead(), AboutModal(), AboutPage(), BackToTop(), ContactPage(), Hero(), InsightIndexPage() (+23 more)

### Community 10 - "route.ts"
Cohesion: 0.24
Nodes (12): useLegacyDeepLink(), requestOpenProblem(), closeOverlay(), navigate(), NavigateOptions, normalise(), readIsModal(), RouteKind (+4 more)

### Community 11 - "Changelog"
Cohesion: 0.33
Nodes (5): Changelog, Findable by search engines and AI assistants, Unreleased, Props, Service

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `lucide-react` connect `routeLink` to `App`, `package.json`, `problems.ts`, `Credentials.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `routeLink` be split into smaller, more focused modules?**
  _Cohesion score 0.12181616832779624 - nodes in this community are weakly interconnected._
- **Why does `react` connect `routeLink` to `meta.ts`, `package.json`, `problems.ts`, `Credentials.tsx`, `App`, `route.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Ten article briefs` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._
- **Why does `motion` connect `routeLink` to `App`, `package.json`, `problems.ts`, `Credentials.tsx`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `meta.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1126984126984127 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06463414634146342 - nodes in this community are weakly interconnected._