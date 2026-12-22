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
