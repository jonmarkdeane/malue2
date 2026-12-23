# Malue website

The marketing site for [Malue](https://jonmarkdeane.github.io/malue2/), which is building a decision intelligence and adoption support platform for healthcare.

It is a static site built with [Astro](https://astro.build), with no UI framework or CSS library.

> **Status:** in design. Most page copy and some images are placeholders, and pages are marked `noindex` so search engines leave them out.

## Getting started

You need Node 22.12 or later.

```sh
npm install
npm run dev
```

The site is served from a sub-path, so open <http://localhost:4321/malue2/>, not the root.

| Command           | What it does                            |
| :---------------- | :-------------------------------------- |
| `npm run dev`     | Starts the dev server                   |
| `npm run build`   | Builds the site to `dist/`              |
| `npm run preview` | Serves the built site, to check locally |

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages, using [this workflow](.github/workflows/astroy.yml).

The address is set by `site` and `base` in [astro.config.mjs](astro.config.mjs). Update both if the site moves to its own domain.

## Structure

```text
src/
├── assets/       Images and logos; page heroes are in assets/heroes/
├── components/   Header, navigation, hero, footer, buttons and content blocks
├── layouts/      Layout.astro for designed pages, standard-md.astro for Markdown
├── pages/        One file per page
└── styles/       global.css: colours, spacing and base styles
public/           Favicons and robots.txt, copied as they are
```

### Pages

| Page                                        | File                               |
| :------------------------------------------ | :--------------------------------- |
| Home                                        | `index.astro`                      |
| About, What we do, How we work, Investors   | `about.astro`, `what-we-do.astro`, `how-we-work.astro`, `investors.astro` |
| Contact                                     | `contact.astro`                    |
| Legal notice, Privacy notice                | `legal.md`, `privacy.md`           |
| Page not found                              | `404.astro`                        |

## Working on the site

**Colours and spacing** are CSS variables at the top of [global.css](src/styles/global.css). `--nav-bg` colours the navigation and footer, `--hero-bg` the hero on secondary pages, and `--pad` sets the page margins.

**Heroes** are set through `Layout`:

```astro
<Layout
  title="About"
  showHero={true}
  heroTitle="About"
  heroStandfirst="A short introduction."
  heroImage={hero}
>
```

This gives the split hero used on secondary pages. The homepage adds `heroSize="full"` for the full-screen version, which doesn't show a standfirst.

**Links** should be relative, such as `./about`. A `<base>` tag in the page head points them at the right sub-path. It also means a bare `#section` link goes to the homepage, so include the page: `./about#our-values`.

**Navigation** links are listed in [Nav.astro](src/components/Nav.astro). Submenu links point to section `id`s, so update both together.

**Accessibility** is checked as the design develops. Give each page one `h1`, use `alt=""` for decorative images, and make sure everything works with a keyboard.
