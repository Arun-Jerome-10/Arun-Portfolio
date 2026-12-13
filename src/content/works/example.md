---
title: Example Work
banner: /works/example/banner.jpg
year: 2026
role: Design / Development
tags: [Interactive, Example Tag]
link: https://example.com
---

> **This is a work detail template.** Copy this file to `src/content/works/<slug>.md`,
> where `<slug>` matches a project item's `slug` in `src/data/works.ts`. Clicking that
> item will render the full detail page; otherwise, the modal shows the shared placeholder.
> This file uses the slug `example`, which matches no work item, so it never renders online.

## Subheading

Standard markdown is supported: **bold**, *italic*, [external link](https://example.com), and lists:

- Point one
- Point two
- Point three

## Images & Video

Put media files under `public/works/<slug>/` and reference them with absolute `/works/...` paths
(`public/works/` is gitignored by default, see `.gitignore`):

![Example image](/works/example/1.jpg)

<video src="/works/example/demo.mp4" autoplay muted loop playsinline></video>

---

Optional frontmatter fields:

| Field | Description |
| --- | --- |
| `title` | Detail title (defaults to the item name in `works.ts`) |
| `banner` | Top banner image path (defaults to gradient placeholder) |
| `year` | Year |
| `role` | Role / responsibility |
| `tags` | Tag array, e.g. `[Interactive, FWA]` |
| `link` | External URL, rendered as the "Visit site" button |
