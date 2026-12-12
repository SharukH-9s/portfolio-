# Admin (local only)

Built in Phase 3. This folder is outside `public/`, so Vercel never deploys it.

## Run

From the repo root (`portfolio/`):

```
npx serve . -l 5500
```

Open `http://localhost:5500/admin/index.html`. `file://` will not work because the admin `fetch`es `../public/data/*.json`.

## Workflow

1. The admin loads `public/data/*.json` as the baseline.
2. Import a repo from GitHub, edit projects, upload optimized project screenshots, author per-project architecture diagrams, write notes and posts, and manage skill groups (add, rename, reorder, delete). Screenshot uploads are resized to WebP and stored separately under `public/assets/projects/`. Architecture diagrams are authored as one route per line, with components separated by `->` (for example, `Browser -> API -> PostgreSQL`). Every change autosaves a draft to `localStorage`.
3. The sidebar shows whether the draft differs from live. "Discard draft" resets to live.
4. Export `projects.json` / `blog.json` / `skills.json` (validated first; errors block export). Uploaded images have individual WebP download buttons; when exporting JSON manually, place them in `public/assets/projects/`. Export `sitemap.xml` after adding/removing projects, notes, or posts. In Chromium, use "Write to public folder…" and pick the `public/` directory to write JSON under `data/`, uploaded images under `assets/projects/`, and a fresh sitemap automatically.
5. Commit and push. Vercel redeploys.

## Notes

- Re-importing a repo that is already in the list only refreshes `languages` and `readme_excerpt`. Notes, highlights, order, summary and description are never touched.
- The optional GitHub token is kept in `sessionStorage` only and is never exported.
- Drafts live in one browser's `localStorage` and can be wiped. Screenshot bytes stay in the local draft; public `projects.json` contains lightweight asset paths. Keep each image under the editor's 160 KB limit. Git is the source of truth: export and commit often.
- IDs are permanent (they are in public URLs), so the editor locks them after the first save.
