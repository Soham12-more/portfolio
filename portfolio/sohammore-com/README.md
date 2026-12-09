# sohammore.com

Personal site. Astro, static output. The home page is a small "desktop" with one short script (clock, windows, draggable icons); every other page works with no JavaScript.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

```
src/pages/index.astro          front page (desktop: orbit menu, windows, files)
src/pages/about.astro          about
src/pages/projects/*.md        one file per project
src/pages/writing/*.md         one file per post
src/layouts/Base.astro         shell: <head>, nav, footer
src/layouts/Article.astro      layout for the markdown pages
src/styles/global.css          all styling and design tokens
```

To add a project or post, drop a new `.md` file into the right folder. It appears
in the listings automatically, ordered by the `order:` value in its frontmatter.

Frontmatter fields:

```yaml
---
layout: ../../layouts/Article.astro
order: 5                # sort position in listings, lower first
title: ...
dek: ...                # one-sentence summary, used in listings and <meta>
meta: ...               # small grey line: dates, stack
stack: ...              # optional, renders at the foot of the page
repo: https://...       # optional, links from the same footer line
---
```

## The evidence margin

Blocks marked `.evidence` float into the right margin on wide screens and stack
inline on mobile. Use them for real artifacts only — output, counts, constraints —
not for pull quotes.

```html
<div class="evidence fail">
<span class="label">Symptom</span>
expected 2000.0000<br>
actual&nbsp;&nbsp; 2450.0000
</div>
```

`fail` turns the rule red, `pass` turns it green, no modifier leaves it grey. Red
means something broke, green means something was verified. Don't use them for
decoration — the colours carry meaning here and stop meaning anything if they're
sprinkled around.

## Deploying to Cloudflare Pages

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Framework preset **Astro**. Build command `npm run build`, output directory `dist`.
4. After the first deploy: Custom domains → add `sohammore.com` and `www.sohammore.com`.

If your domain's nameservers already point at Cloudflare, the DNS records are
created for you. If they're still at your registrar, either move the nameservers
over or add the CNAME Cloudflare shows you.

## Before it goes live

- [ ] Fill in the two `TODO` comments in `projects/argentum.md` and `projects/nsga2-scheduling.md`
- [ ] Re-read every claim and cut anything you can't defend in an interview
- [ ] Check the Mainfreight paragraph in `about.astro` is fine to say publicly
- [ ] Add a LICENSE to the repos you link to
