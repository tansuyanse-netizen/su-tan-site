# Su Tan: personal website

A static portfolio site built with [Astro](https://astro.build) and TypeScript, hosted on GitHub Pages at https://tansuyanse-netizen.github.io/su-tan-site/. Every push to `main` redeploys the site.

## Run it locally

You need Node 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/su-tan-site/
npm run build    # production build in dist/
npm run check    # type and content checks
```

## Where things live

| What | File |
| --- | --- |
| Name, email, LinkedIn, GitHub, SEO description | `src/data/site.ts` |
| Home page value line and intro | `src/pages/index.astro` |
| Case studies | `src/content/work/*.mdx` |
| Projects | `src/content/projects/*.md` |
| CV sections | `src/content/cv/*.md` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| CV PDF | `public/su-tan-cv.pdf` |
| Images | `public/images/...` |

## Add a case study

1. Copy a file in `src/content/work/`, for example `yulife.mdx`, and rename it. The file name becomes the URL: `my-new-project.mdx` is published at `/work/my-new-project`.
2. Edit the details at the top of the file (the frontmatter). Image paths start with `/images/...`; the base path is added automatically.


   ```yaml
   ---
   title: My new project
   summary: One line shown on the card and under the title.
   order: 5                     # position on the Work page (lower = first)
   tags: [UX, Research]
   status: In progress          # optional: shows a label
   role: Product lead           # optional facts row: role, company, timeline, team
   company: Example Ltd
   timeline: 2026
   team: 3 people
   cover: /images/work/my-new-project/cover.png   # optional
   coverAlt: Describe the image
   draft: true                  # optional: hides the page until you remove this
   ---
   ```

3. Write the page below the frontmatter in Markdown. Use `##` for the main sections (The problem, Who it was for, Process, Key decisions, Outcome, What I'd do next) and `###` for sub-steps.

The "Next case study" link is added automatically, following `order`.

### Extras you can use in `.mdx` files

These work in any `.mdx` file without an import.

Image with a caption (put the image in `public/images/work/...`):

```mdx
<Figure src="/images/work/my-new-project/journey.png" alt="User journey map" caption="The onboarding journey before the redesign." />
```

Add `wide` to make it a little wider than the text on desktop.

Pull quote:

```mdx
<PullQuote cite="Clinician, discovery interview">It needs to know when to stop talking and hand over.</PullQuote>
```

Before/after or side-by-side comparison:

```mdx
<Compare leftLabel="Base model" rightLabel="Tailored agent" caption="Same question, two answers.">
  <div slot="left">
    Text for the left side. **Markdown** works here.
  </div>
  <div slot="right">
    Text for the right side.
  </div>
</Compare>
```

Use `<Figure>` for images rather than plain Markdown `![alt](/images/...)`: `<Figure>` adds the site's `/su-tan-site` base path for you; plain Markdown images do not.

## Add a project

Copy a file in `src/content/projects/` and edit the frontmatter. Any text below the frontmatter is optional and shows on the card under the description.

```yaml
---
title: My project
description: Short description for the card.
order: 3
tags: [Python, NLP]
image: /images/projects/my-project.png   # optional, 16:10 works best
imageAlt: Describe the image
github: https://github.com/...           # leave out to hide the GitHub button
demo: https://...                        # leave out to hide the Live demo button
---
```

## Update the CV

- Each CV section is a file in `src/content/cv/`. `order` sets the section order. Use `###` for each job title, followed by a dates line, then bullets.
- Replace `public/su-tan-cv.pdf` with the latest PDF. The "Download CV (PDF)" button links to it.

## Change the look

Colours, fonts, font sizes and spacing are all CSS variables in `src/styles/tokens.css`. The site uses Inter, self-hosted via `@fontsource-variable/inter`. To change the font, install another Fontsource package, import it at the top of `src/styles/global.css` and update `--font-body` / `--font-heading`.

## SEO and sharing

- Page titles and descriptions are set per page. The site-wide default is in `src/data/site.ts`.
- A sitemap is generated at `/su-tan-site/sitemap-index.xml`.
- The Open Graph image (`public/og.png`), favicon and touch icon are generated from the HTML files in `scripts/images/`. Run `npm run images` to regenerate them (needs Google Chrome and ImageMagick).

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main` (you can also run it by hand from the Actions tab). In the repo settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.

The site address is set in `astro.config.mjs`. To move to a custom domain later, change `site` to the domain and `base` to `/`, then add the domain under **Settings → Pages**.
