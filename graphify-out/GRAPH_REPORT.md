# Graph Report - Wazimu-Portfolio  (2026-12-16)

## Corpus Check
- 60 files · ~41,514 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .webmanifest 1, .css 1)

## Summary
- 335 nodes · 869 edges · 16 communities (13 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b83ecb12`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- routeLink
- Ten article briefs
- meta.ts
- package.json
- WorkPage.tsx
- generate-seo.mjs
- problems.ts
- Credentials.tsx
- compilerOptions
- TricretaPage.tsx
- route.ts
- Changelog
- CLAUDE.md
- AI visibility playbook

## God Nodes (most connected - your core abstractions)
1. `App()` - 32 edges
2. `routeLink()` - 29 edges
3. `lucide-react` - 25 edges
4. `PageShell()` - 22 edges
5. `pathFor` - 20 edges
6. `react` - 20 edges
7. `site` - 17 edges
8. `motion` - 16 edges
9. `headFor()` - 15 edges
10. `Ten article briefs` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Findable by search engines and AI assistants` --references--> `Service`  [INFERRED]
  CHANGELOG.md → src/data/services.ts
- `App()` --calls--> `Hero()`  [EXTRACTED]
  src/App.tsx → src/components/Hero.tsx
- `App()` --calls--> `SiteHeader()`  [EXTRACTED]
  src/App.tsx → src/components/SiteHeader.tsx
- `useLegacyDeepLink()` --calls--> `navigate()`  [EXTRACTED]
  src/App.tsx → src/lib/route.ts
- `App()` --calls--> `AboutModal()`  [EXTRACTED]
  src/App.tsx → src/components/AboutModal.tsx

## Import Cycles
- None detected.

## Communities (16 total, 3 thin omitted)

### Community 0 - "routeLink"
Cohesion: 0.11
Nodes (37): lucide-react, AboutPage(), Capability(), StackChip(), ContactPage(), Hero(), InsightIndexPage(), formatDate() (+29 more)

### Community 1 - "Ten article briefs"
Cohesion: 0.06
Nodes (30): 10. Should you hire a freelancer, an agency, or build in-house?, 1. What 48 client projects taught me about where Kenyan businesses lose money, 2. n8n vs Make vs Zapier for M-Pesa and WhatsApp automation, 3. WhatsApp Business API + M-Pesa: the complete integration guide, 4. The real cost of doing it manually — with the arithmetic, 5. How I cut an n8n workflow from 172 nodes to 6, 6. What automation actually costs in Kenya, 7. Why most Kenyan business websites fail — expanded (+22 more)

### Community 2 - "meta.ts"
Cohesion: 0.10
Nodes (38): App(), useDocumentHead(), useLegacyDeepLink(), BackToTop(), Method(), PROCESS, findInsight(), insights (+30 more)

### Community 3 - "package.json"
Cohesion: 0.07
Nodes (37): dependencies, lucide-react@^0.546.0, motion@^12.23.24, react@^19.0.0, react-dom@^19.0.0, @tailwindcss/vite@^4.1.14, vite@^6.2.0, @vitejs/plugin-react@^5.0.4 (+29 more)

### Community 4 - "WorkPage.tsx"
Cohesion: 0.32
Nodes (11): Avatar(), Card(), Testimonials(), WorkPage(), displayMeta(), displayName(), initials(), Testimonial (+3 more)

### Community 5 - "generate-seo.mjs"
Cohesion: 0.12
Nodes (23): AI_AGENTS, dist, llmsFullTxt(), llmsTxt(), main(), plain(), robotsTxt(), root (+15 more)

### Community 6 - "problems.ts"
Cohesion: 0.15
Nodes (23): motion, AboutModal(), Props, CategoryBadge(), Props, Portal(), ProblemDetail(), Props (+15 more)

### Community 7 - "Credentials.tsx"
Cohesion: 0.53
Nodes (4): CertificateFigure(), Credentials(), Credential, credentials

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules, jsx, lib, module (+9 more)

### Community 9 - "TricretaPage.tsx"
Cohesion: 0.15
Nodes (18): react-icons@^5.6.0, react, react-icons, Props, SiteHeader(), socialLinks, TricretaFeature(), automation (+10 more)

### Community 10 - "route.ts"
Cohesion: 0.21
Nodes (15): Props, InsightModal(), Insights(), readTime(), Insight, closeOverlay(), NavigateOptions, normalise() (+7 more)

### Community 11 - "Changelog"
Cohesion: 0.50
Nodes (3): Changelog, Findable by search engines and AI assistants, Unreleased

### Community 15 - "AI visibility playbook"
Cohesion: 0.14
Nodes (14): AI visibility playbook, Measurement, On Wikipedia — a reality check, Priority 1 — LinkedIn (do this first, this week), Priority 2 — Google Business Profile (free, 20 minutes, 1–3 days to verify), Priority 3 — GitHub as a landing page, Priority 4 — Communities (the highest-ceiling, slowest-burn item), Priority 5 — YouTube (+6 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `lucide-react` connect `routeLink` to `meta.ts`, `package.json`, `WorkPage.tsx`, `problems.ts`, `Credentials.tsx`, `TricretaPage.tsx`, `route.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `routeLink` be split into smaller, more focused modules?**
  _Cohesion score 0.10667634252539913 - nodes in this community are weakly interconnected._
- **Why does `react` connect `TricretaPage.tsx` to `routeLink`, `meta.ts`, `package.json`, `WorkPage.tsx`, `problems.ts`, `Credentials.tsx`, `route.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Ten article briefs` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Why does `App()` connect `meta.ts` to `routeLink`, `WorkPage.tsx`, `problems.ts`, `Credentials.tsx`, `TricretaPage.tsx`, `route.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `meta.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09898242368177614 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._