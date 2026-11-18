# verethragna111.github.io

Personal project portfolio — static site served by GitHub Pages (no build step).

## Structure

```
index.html               Home: hero, about, project grid, contact
projects/<id>.html       One page per project
projects/_template.html  Starting point for new project pages
assets/css/main.css      Single stylesheet (cyberpunk theme)
assets/js/projects.js    Project registry — the single source of truth
assets/js/main.js        Renders nav/footer, the home grid and project headers
images/<id>/             Images for each project
```

## Adding a project

1. Add an entry to `assets/js/projects.js` (`id`, `title`, `codename`, `summary`,
   `status`: `online` | `dev` | `planned`, `year`, `tags`, `cover`, `page`, `repo`, optional `demo`).
2. Copy `projects/_template.html` to `projects/<id>.html` and set `data-project="<id>"`.
3. Write the content sections and drop images in `images/<id>/`.

A `planned` project can omit `page` — it shows on the home grid as a locked card.

## Local preview

```
python3 -m http.server
```
then open http://localhost:8000 (opening `index.html` directly also works).
