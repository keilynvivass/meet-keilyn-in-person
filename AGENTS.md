<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All editable site content lives in src/content/site.ts; components read from it. Why: owner is a beginner and edits in one place.
- Site copy is Spanish except the English greeting. Why: owner's request.
- No CMS; Lovable Cloud is used only to store portfolio form submissions (quote_requests, discovery_requests; anon insert-only). Why: owner asked for working forms, content stays in site.ts.
- /portfolio copy is Portuguese with English headlines, as the owner wrote it. Why: owner's request.
- Garden background (pond, koi canvas, lanterns, petals) is mounted once in __root via GardenBackground; pages render on top and PageShell's `dim` controls its darkness. Why: it must not restart on navigation.
- KoiPond bakes canvas filters (tint, blur, shadow) into offscreen sprites once and pauses when the tab is hidden; never set context.filter inside the frame loop. Why: per-frame filters stalled mobile GPUs.
- Google Fonts load via an injected stylesheet script in __root head(), not a blocking <link rel="stylesheet">. Why: faster first paint.

- One main landmark lives in the root; page shells use ordinary containers so legal, error and content pages share it.
- Consent uses the provided per-purpose module and Consent Mode defaults before any other scripts; optional click tracking requires a choice everywhere. Why: predictable privacy controls without new trackers.
- Public routes declare staticData.sitemap; the router-derived sitemap uses the primary public origin and omits lastmod without authoritative page timestamps.
- Public form inserts stay subject to validation in both Zod and insert-only database policies; visitors never read, edit or delete enquiries.
- Security headers use compatible partial CSP directives; do not add framing restrictions that break the editor preview.
