# Portfolio template

A single-page portfolio for software engineers: a strong editorial hero, a live code card, selected work, an about section, a timeline, and a contact panel. It is built as a **template** — the content lives in one config file, so you can make it yours without touching the design.

No framework, no build step, no dependencies. Plain HTML, CSS, and JavaScript.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
cd portfolio
python3 -m http.server 8000
# then visit http://localhost:8000
```

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a plain web server.

## Make it yours

Open [`assets/config.js`](assets/config.js) and edit the content. That's the main file you need.

| Key | What it controls |
| --- | --- |
| `name`, `role`, `title`, `description` | Site title, meta description, brand, hero code card |
| `shortBio` | Short description under the profile name |
| `location`, `email` | Hero meta, contact details, mobile menu |
| `availability`, `availabilityShort` | Header/hero status and compact status |
| `headline`, `lede`, `roles`, `meta` | Hero copy and the rotating role |
| `tech` | The marquee strip, the code card, and the Skills dialog list (duplicates removed) |
| `stats` | Three numbers in the About section |
| `about` | Section title, lead, paragraphs, and the three value rows |
| `projects` | Work cards (see below) |
| `experience` | Timeline entries |
| `socials` | Contact panel links |
| `footerNote` | Small footer line |

### Skills list

The **Skills** button in the hero footer opens a dialog built from `tech`. Duplicate entries are removed automatically, so the list stays in sync with the marquee. Add or rename technologies in the `tech` array; no other file needs editing.

Then replace the example details — the name, email, companies, and project descriptions are fictional placeholders.

### Add a profile photo

Put an image in `assets/profile.jpg` (or any local path) and set:

```js
profile: "assets/profile.jpg",
```

The same photo appears in the circular avatar on the front page and the About portrait. Use a local file; the CSP only allows same-origin images. Until you do, the hero circle shows your initials and the About section uses a typographic monogram card.

### Projects

Each project supports:

```js
{
  index: "01",
  type: "SaaS platform",
  title: "Atlas",
  subtitle: "Analytics",
  description: "One or two sentences about the problem and what you built.",
  tags: ["TypeScript", "Go", "React"],
  result: { value: "2.4M", label: "events / day" },
  visual: "atlas",   // "atlas" | "relay" | "orbit"
  url: "https://your-case-study.example.com",
  wide: false        // true = full-width layout on the last project
}
```

- `visual` selects one of three built-in UI illustrations. To use a custom image or SVG, edit `artwork` in `assets/js/artwork.js`.
- If `url` is `"#"` or empty, the card is not linked and the footer reads “Case study” instead of linking out. Set it to a real URL to make the media and the case-study link clickable.
- The first project is large (7 columns), the second is smaller (5 columns), and any project with `wide: true` spans the full row in a two-column layout.

### Editing copy and section headings

Most copy is in `config.js`. The section headings and a few supporting lines are in `index.html` (`#work`, `#about`, `#experience`, `#contact`). Search for the text you want to change.

## Deploy

**GitHub Pages**

1. Push the folder to a repository.
2. In the repo: Settings → Pages → Deploy from a branch → choose `main` and `/ (root)` → Save.
3. Wait for the deployment, then visit `https://<username>.github.io/<repo>/`.

For a user site (`<username>.github.io` repository), publish from the root as well.

**Netlify / Vercel / Cloudflare Pages**

Import the repository or drag the folder onto the host's dashboard. There is no build command and no publish directory to configure (for drag-and-drop, use the folder itself).

**Custom domain**

Add the domain in the host's DNS settings, then point a `CNAME` (or the host's recommended records) at it. Update the `<title>` and any canonical URL if you add one.

## Security

The site is a static portfolio: no backend, forms, cookies, accounts, or third-party scripts. It ships with a defense-in-depth baseline:

- **Content Security Policy** in `index.html` (meta fallback) and in `_headers`/`vercel.json` for hosts that support custom response headers. It restricts scripts, styles, fonts, images, and connections to the site, blocks objects and form actions, and prevents framing where headers are supported.
- **Security response headers** (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, and `Strict-Transport-Security`) in `_headers` (Netlify/Cloudflare Pages) and `vercel.json` (Vercel). GitHub Pages does not support custom response headers; the meta CSP and referrer tag still apply, but HSTS and `frame-ancestors` need a CDN/DNS layer there.
- **Self-hosted fonts** in `assets/fonts/` (Inter Tight, Instrument Serif, JetBrains Mono; SIL Open Font License 1.1, see `assets/fonts/OFL.txt`), so the page makes no third-party font requests.
- **Escaped rendering and link sanitizing.** All config-driven text is HTML-escaped. `safeHref()` in `assets/js/utils.js` allows only `#`, `mailto:`, `http(s)://`, and same-origin relative URLs; `javascript:`, `data:`, and other schemes are neutralized.
- **No user input.** There is no server-side code or form processing, so there is no injection surface. If you add a form, analytics, or a third-party embed, add the minimum CSP directives and keep HTTPS; do not add `script-src 'unsafe-inline'` or `'unsafe-eval'`.

Use HTTPS in production. If you set `SITE.profile` or the About portrait to an external image, either host it locally (the CSP only allows same-origin images) or add that origin to `img-src` deliberately. Social links use `rel="noopener noreferrer"`; project links open in the same tab.

## Design notes

- **Palette:** near-black warm white type with a single lime accent. The accent and neutral tokens are defined once in `:root` in `assets/styles.css`.
- **Type:** Inter Tight for display and body, Instrument Serif for italic accents, JetBrains Mono for labels and code. The fonts are self-hosted latin woff2 subsets in `assets/fonts/` (SIL OFL 1.1), so there are no third-party font requests; system fallbacks are included.
- **Motion:** staggered hero entrances, a live code card, rotating roles, a scrolling status ticker, scroll reveals, a draw-on timeline, animated counters, magnetic buttons, and a cursor-following spotlight on project cards.
- **Accessibility:** semantic landmarks, skip link, visible focus states, aria-expanded on the menu, external-link handling, and full `prefers-reduced-motion` support (reveals are shown, marquee becomes scrollable, loops stop).
- **Responsive:** down to ~320px. The hero stacks, the timeline collapses to a left rail, and the wide project becomes a single column.

## Files

```
index.html              Structure and static section copy
assets/config.js        All editable content
assets/js/main.js       Boot sequence
assets/js/render.js     Content rendering
assets/js/motion.js     Motion and pointer effects
assets/js/nav.js        Header, scroll progress, mobile menu
assets/js/skills.js     Skills dialog
assets/js/utils.js      Shared helpers
assets/js/artwork.js    Project illustrations
assets/styles.css       Design system and responsive layout
assets/fonts.css        Self-hosted @font-face rules
assets/fonts/           Local woff2 font files and the OFL license
assets/favicon.svg      Browser icon
_headers                Security headers for Netlify/Cloudflare Pages
vercel.json             Security headers for Vercel
```

## Browser support

Current Chrome, Safari, Firefox, and Edge. Uses modern CSS (`clamp()`, grid, `:has`-free selectors, CSS custom properties) and ES2020 JavaScript.
