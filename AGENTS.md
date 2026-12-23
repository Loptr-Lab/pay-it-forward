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
