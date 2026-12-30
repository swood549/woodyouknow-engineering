# Wood You Know Engineering

A personal engineering leadership publication by Scott Wood, covering engineering leadership, engineering excellence, reliability, AI, product strategy, and lessons learned.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, and MDX.

## Getting started

Requires Node.js 24 (see `.nvmrc`).

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Checks

```bash
npm run lint
npm test
npm run build
npx tsc --noEmit
npm audit
```

Every check must pass before a commit or merge. Run the build before the type-check, because the build generates the route types that `tsc` needs.

GitHub Actions runs the same checks on pull requests to `main` and pushes to `main`. The workflow is `.github/workflows/validate.yml`. It only validates; Vercel deploys the site.

## Writing articles

Articles are MDX files in `content/articles/`. Git is the only content store.

1. **Create** `content/articles/my-article.mdx`, starting with this metadata block:

   ```mdx
   ---
   title: "Article title"
   slug: my-article
   description: One or two sentences for listings and search results.
   category: leadership
   author: Scott Wood
   publicationDate: null
   status: draft
   ---

   The article starts here. Use ## for the first level of headings.
   ```

2. **Preview** it with `npm run dev` at <http://localhost:3000/articles>. Drafts appear only here, marked "Draft".
3. **Revise** and reload. Mistakes in the metadata or MDX show an error naming the file and the fix.
4. **Publish** by setting `status: published` and a `publicationDate`. Run `npm run build` to check it.
5. **Release** it by committing and merging to `main`. Vercel builds and deploys the site.

> [!WARNING]
> **Drafts are not confidential.** They are left out of the website, but this GitHub repository is public, so anyone can read a draft as soon as it is pushed, and it stays in the Git history. Images in `public/` are also reachable on the live site by direct link, even if only a draft uses them. Keep anything sensitive out of the repository.

### Metadata

| Field | Required | Notes |
|---|---|---|
| `title`, `description`, `author` | Yes | Put values containing a colon in quotes |
| `slug` | Yes | The address: `/articles/<slug>`. Lowercase letters, numbers and hyphens. Must be unique; `category` is reserved. |
| `category` | Yes | `leadership`, `excellence`, `reliability`, `ai` or `product` (IDs from `src/lib/topics.ts`) |
| `status` | Yes | `draft` or `published` |
| `publicationDate` | When published | `YYYY-MM-DD`, not in the future. Scheduling is not supported. |
| `updatedDate` | No | `YYYY-MM-DD` |
| `featured` | No | Homepage position: `1`, `2` or `3`. See Featured articles. |
| `tags` | No | A list, such as `[hiring, culture]`. Stored for later use. |
| `image`, `imageAlt` | No | Set both or neither |
| `originalUrl` | Historical only | Where the article first appeared, starting with `https://` |

Reading time is calculated automatically. Invalid metadata in any file, including a draft, stops the build.

### Content

- Standard Markdown plus tables. The title is the page's main heading, so start at `##`.
- Put PNG, JPEG or WebP images in `public/images/articles/`. Alternative text is required, and the optional title becomes a caption: `![Description](/images/articles/name.webp "Caption")`. Small images keep their own size. An image near the start of an article loads immediately, and the rest load as the reader scrolls.
- MDX treats `<` and `{` as code. Write `\<` or `\{` for the plain characters.

**MDX is executable code** that runs during the build. Review contributed articles as you would review code, and never compile MDX from outside this repository.

### Featured articles

The homepage shows up to three articles in Featured Perspectives. Give each one a position with `featured`: `1` is the large lead article, and `2` and `3` sit beside it. To change the selection, edit that field in the articles concerned.

- Two articles cannot share a position, even if one is a draft. The build stops and names both files.
- Drafts are never shown there, even in development. If a position is empty, the next article moves up. With no featured articles, the section is hidden.

### Historical articles

Setting `originalUrl` marks an article as historical. Its page links to the original, and shows the description only in listings and search results, so that readers see the original text alone. Use the original date as `publicationDate`.

Preserve the author's ideas, wording and technical recommendations. Record every difference from the original in `docs/editorial-changes.md`.

### Test articles

`tests/fixtures/` holds clearly labelled placeholder articles. Builds never read them. To see them locally, set `ARTICLE_FIXTURES=1` before starting the development server. In PowerShell:

```powershell
$env:ARTICLE_FIXTURES = "1"; npm run dev
```

## Design system

Design tokens and base styles live in `src/app/globals.css`. Fonts are loaded in `src/app/layout.tsx`.

| Color | Hex | Use |
|---|---|---|
| Ivory `ivory` | `#F8F7F3` | Page background |
| Charcoal `charcoal` | `#202722` | Body text |
| Forest `forest` | `#294B3D` | Links, buttons, focus rings, accents |
| Sage `sage` | `#89998A` | Decoration only on ivory |
| Bronze `bronze` | `#B28A58` | Decoration only on ivory |

- **Type:** Playfair Display for headlines (`font-serif`), Inter for everything else (`font-sans`).
- **Sizes:** `text-display`, `text-headline`, `text-title`, `text-lede`, `text-eyebrow`. `h1` to `h3` are styled by default.
- **Layout:** `page-container` for page width and gutters, `py-section` for vertical spacing.
- **Buttons:** use `bg-forest text-ivory`.
- **Theme:** light only.

## Contributing

Project standards and the development workflow are in `CLAUDE.md`.
