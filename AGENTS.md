# UI SDK usage in PLAY IT FORWARD

- This project uses Vercel UI SDK React components (`@ui-sdk/react`) and behaviors (`@ui-sdk/core`) selectively.
- Before creating or changing SDK components, consult the official docs and package documentation in `node_modules/@ui-sdk/react/docs/llms.txt` after dependencies are installed.
- Import components from dedicated entry points, such as `@ui-sdk/react/select`; there is no root import.
- UI SDK is beta. Prefer native HTML for simple controls; use SDK when it materially improves keyboard, focus, popup, or ARIA behavior.
- Preserve PLAY IT FORWARD's existing visual design. SDK components are unstyled; style them using project CSS.
- Do not add agent-bridge/WebMCP functionality or automatic publishing without a separate product/privacy review.

## Public domain and search metadata

- The public site is `https://playitforward.loptrlab.com`; `src/lib/site-config.json` is the shared origin for canonical URLs, sitemap, robots, social previews, RSS links, and site sharing. Use the `definePageMetadata` helper for route metadata. Do not restore the legacy GitHub Pages path.
- Preserve the intentional `/tour-side-quests/` canonical alias to `/route/` and stable historical RSS GUIDs; they are distinct from current public links.
- The root-domain build must pass `npm run build` (including the SEO export and internal-fragment checks). Verify the deployed custom domain, not only preview or repository state. No stylesheet or content redesign is needed for metadata repairs.

## Shared CSS and reading layout — owner direction, 23 December 2026

- Read the [canonical ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md) and apply the shared typography and stylesheet guidance with this repository's local release requirements.
- `src/app/globals.css` is the single authoritative stylesheet for all pages. Define semantic, rem-based reading tokens once (body 20px / 1.7, reading titles 32–48px and relaxed tracking/leading at default text size). Reuse them on field notes, resources, indexes, maps and Atlas; campaign display headings and game UI have distinct roles. Do not copy the typography into separate page CSS or inline overrides.
- Preserve branded colors, intentional column widths, navigation, link contrast, map connections, and accessible controls. Test all affected reading routes at narrow, iPad and desktop widths, at 100% and 200% text scaling (without clipping/horizontal page scroll); verify unchanged experience controls, one stylesheet, successful static build/SEO/fragment checks and deployed custom domain. Native iPad/Safari/VoiceOver acceptance remains tester work; no automated compliance claim.

## Audience-first design and discoverability — owner direction, 25 December 2026

- The shared Material 3 guidance is adapted to the **music-led fan adventure**, not a replacement brand. Preserve the existing black/pink/lime palette, approved media, readable type and plain-language, consent-first experience. Keep one prominent hero action; quieter secondary routes lead to actual playable stories, the planning tool and artist discovery.
- Use the shared `SiteMainNavigation` in the root layout. Page-only pathways may remain as separately labelled secondary navigation, never another competing main menu. Keep Search accessible from the header; the existing Field Notes index houses the local, client-only discovery tool, editorial list and Reaction Economy reading order. Maintain working destinations as content changes.
- Do not bury the artist directory below long essays, or the adventure builder below feature cards. Keep existing campaign, tribute, sources and archive content at stable anchors, and keep time-sensitive material honestly dated. Preserve the one-authoritative-stylesheet and root-domain build; test keyboard menus, search, reading order, responsive widths, enlarged text and actual play. No new hosting, dependencies or preview deployments without approval.

## Field Notes editorial endings — owner direction, 25 December 2026

- Every editorial article must end with a readable, contextual onward-reading block before the shared site footer. For established series use one shared reading-order component (ReactionSeries for Reaction Economy), list every current series entry, mark the current article with aria-current="page", and keep the same sequence across all articles and the Field Notes index. Do not place the series only at the top.
- For all other indexed Field Notes articles use the shared RelatedFieldNotes component with heading “If you enjoyed this article, you might like…” and three relevant, deliberately curated existing article links plus the Field Notes index. Add the new article to the canonical posts index, curate its recommendations, and update related entries as warranted. Never link the article to itself, duplicate a recommendation, invent a route, use tracked suggestions, or add a second competing site footer. The media-resource directory and Field Notes index are resource/navigation pages, not individual articles.
- Extend the existing discovery test to cover every canonical article and ensure each related block has three distinct internal destinations and each series article has exactly one reading order at its end. Preserve brand, accessible readable type, one stylesheet, and responsive 100%/200% reflow. Use existing assets and approved hosting; verify live links before claiming publication.
