# xyantix.com

Personal site for security write-ups and notes. Built with [Astro](https://astro.build) as a fully static site, hosted on Cloudflare Pages.

## Writing

```bash
npm run new writeup "SSRF in the PDF exporter"   # long-form post
npm run new note "Optional title"                # short microblog post
npm run dev                                      # preview at http://localhost:4321
```

New posts start with `draft: true`. Drafts show up in `npm run dev` but are left out of the live site. When a post is ready, change it to `draft: false` (or delete the line), then commit and push.

- **Write-ups** live in `src/content/writeups/`. The frontmatter supports `severity`, `cve`, `program`, `bounty`, `status`, `tags` and `updated`. See `src/content.config.ts` for the full schema.
- **Notes** live in `src/content/notes/`. Only `date` is required; `title`, `tags` and `link` are optional.
- **Images:** put them next to the post (for example `src/content/writeups/my-post/poc.png` with the post at `my-post/index.md`) and reference them as `![poc](./poc.png)`. Astro optimises them for you.
- Code blocks get syntax highlighting automatically. Tag them with the language: ` ```http `, ` ```python `, ` ```bash `.

Site name, tagline and social links are in `src/consts.ts`. The about page is `src/pages/about.md`.

## Deploying (Cloudflare Pages)

1. Push this repo to GitHub.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and choose the repo.
3. For the framework preset choose **Astro**. The build command is `npm run build` and the output directory is `dist`.
4. Once it's deployed, go to **Custom domains** and add `xyantix.com` and `www.xyantix.com`. The DNS for the domain is already on Cloudflare, so the records get updated for you.

After that, every push to `main` deploys automatically.

## Security

- `public/_headers` sets a strict CSP, HSTS and related headers. Scripts and stylesheets are never inlined, so the CSP doesn't need `'unsafe-inline'` for scripts.
- `public/.well-known/security.txt`: update `Contact` once there's an inbox for the domain, and renew `Expires` every year.
- `public/pgp.txt`: paste your public key here.
