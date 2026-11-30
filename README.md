# Iron & Hawthorn Fencing

A static Next.js website for a fictitious family fencing and gate builder in Ballarat. The Jamstacks
gallery sample uses invented business details, projects and guide prices. Replace those details when
adapting the design for a real business.

## Run locally

Use Node 24 or later.

```sh
npm ci
npm run dev
```

For a production preview, run `npm run check` and then `npm start`. The check runs the tests,
type checks and builds the static export into `out/`. The production build uses Next.js’s Webpack
mode so CSS compilation also works in environments that block Turbopack’s local worker port.
For development in that environment, use `npm run dev -- --webpack`.

| Route | What visitors can do |
| --- | --- |
| `/` | Compare material starting prices, choose a fencing purpose and find the yard |
| `/fences/` | Filter fence specifications, compare heights and guide prices, and find matching gates |
| `/projects/` | Filter the installed fencing projects by material |
| `/measure/` | See how a free on-site measure works and where the crew travels |
| `/contact/` | Send a fencing enquiry or find the yard’s contact details and hours |
| `/404.html` | Find a route back to the catalogue or contact the crew |

## Edit the site

| File | What to edit |
| --- | --- |
| `content/business.ts` | Homepage `headline` and `introduction`, `publicEmail`, `publicPhone`, `addressLines`, `serviceArea`, `openingSchedule`, `measureLead` and enquiry guidance |
| `content/fences.ts` | Fence specifications, materials and the fence pictured in each Home comparator bay |
| `content/gates.ts` | Gate sizes, prices, availability, automation and compatible fence IDs |
| `content/projects.ts` | Installed lengths, heights, town, fencing, gates and Home features |
| `content/uses.ts` | Purpose labels and the Home chooser prompts |
| `app/page.tsx`, `app/<route>/page.tsx`, `app/not-found.tsx` | Page headings, calls to action, walkthroughs, and advice and checklist copy in page order |
| `site.config.json` | Public name, metadata description, domain, IANA time zone and Jamstacks configuration |
| `app/tailwind.input.css`, `components/boundary-art.tsx` | Light and dark palettes, paper and timber textures, tape rules, section edges (`edge-palings`, `edge-gouge-top`, `edge-gouge-bottom`), background decorations (`decor-sky`, `decor-survey`) and original SVG illustrations |
| `public/hero-gate-light.webp`, `public/hero-gate-dark.webp` | Paired linocut hero prints for light and dark mode. Replace both with wide WebP files of the same scene, crop and size; keep the left third calm so the headline stays readable. Update the description in `components/home-parts.tsx` if the scene changes. |
| `app/icon.svg` | Branding-iron site icon. The light hero print also serves as the share image. |

The wordmark comes from the configured name. Rye
(`@fontsource/rye`) and Bitter Variable (`@fontsource-variable/bitter`) are self-hosted. Both packages
include their SIL Open Font License 1.1 text.

### Common edits

- **Guide prices.** Change `priceFromPerMetre` and `priceToPerMetre` on the fence in
  `content/fences.ts`. Use whole AUD from 40 to 1000, with the lower price strictly below the
  higher price. Home calculates each material’s start price from available fences and also shows
  the price of its pictured fence while that fence is available. The catalogue and structured data
  use the same prices. Gate prices in `content/gates.ts` are whole AUD per gate or set.
- **Measure wait.** Change `measureLead` to the sentence you want customers to see on Home and Contact.
- **Availability.** Set a fence or gate’s `available` to `false` to keep its listing visible with
  “Not taking new orders”. Unavailable fences drop out of Home starting prices and receive
  out-of-stock structured data.
- **New project.** Add an entry at the top of `content/projects.ts`. Use a unique lower-case,
  hyphenated ID. Add the town if you want to publish it, a fence ID and an offered height in millimetres.
  Use corresponding gate IDs, or an empty array for a fence-only project. Specify a length
  from 1 to 2000 metres, a year and a short job note. Keep exactly three featured entries.
- **Yard hours.** In `content/business.ts`, use local intervals such as `Mo-Fr 07:00–16:30; Sa 08:00–12:00`.
  Omit closed days. The live line uses the configured time zone and refreshes every minute. The posted
  schedule works with JavaScript off.
- **Yard address.** Set `addressLines` in street, town, region, postcode and country order, separated by `\n`.
  Keep the region or postcode line empty when it does not apply. Use an empty string to hide the address
  and maps. When editing the demo by hand, clear the sample `demoMapPin` and `yardDirections`.
- **Page copy.** Edit the text inside named components in the relevant route, for example
  `<SectionTitle>The fence line</SectionTitle>` on Home. Edit shared details and filterable data
  in their owning content files. Run `npm run check` after edits for item-specific feedback.

The fences and projects are present in the static export. With JavaScript, the filters update
`?material=` and `?use=` for shareable selections and browser history. Without JavaScript the filter
links jump to relevant sections and the full catalogue stays on the page.

## Contact and public configuration

`site.config.json` is the provisioner’s public configuration. Keep its existing shape.

| Build variable | Meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Public website ID. An empty resolved ID selects the email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | Public CDN asset base, default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname override for the configured domain |
| `SITE_TIME_ZONE` | Override for the configured IANA yard time zone |
| `PAGES_BASE_PATH` | Project export path such as `/preview` |
| `PAGES_BASE_URL` | Actual Pages origin and path for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only test setting, disallowed in Actions |

See [.env.example](.env.example) for local settings. The hosted form renders only on Contact
with a public Jamstacks site ID. Its runtime owns the name, email and message fields,
submission and results. Email and any configured phone number appear whether the form is enabled or unavailable.
Entering and leaving Contact uses full document loads. For project-path verification, build and
serve with matching prefixes.

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Check the form with a configured site ID and check the email fallback with the ID unset.
An enquiry requests a reply to arrange a time. Actual delivery depends on the provisioned
Jamstacks site and must be verified separately.

## GitHub Pages and gallery assets

The [Pages workflow](.github/workflows/pages.yml) runs tests, type checks and exports the site.
It builds pull requests and publishes eligible main or manual runs. Set GitHub Pages to use
GitHub Actions. The workflow retains the Jamstacks `provisioning_id` dispatch input and correlated
run name. If the repository uses a custom domain, update the Pages domain and DNS settings. The domain
itself comes from `SITE_DOMAIN` or `site.config.json`. HTTPS enforcement depends on the Pages
certificate being ready.

Restrictive host-level CSP must permit the site’s scripts, inline theme bootstrap, the configured
Jamstacks CDN and the hosted form’s API origin. The map needs `frame-src https://www.google.com`.

The [gallery metadata and screenshots](jamstacks/README.md) are source-only and removable.
For a gallery refresh, run a normal `npm run build`, then use the Jamstacks portal’s
`tools/template-screenshots/capture.mjs` to capture the light and dark Home previews. Run
`node --test jamstacks/config.test.mjs` separately. The customer export and Pages workflow work
without `jamstacks/`. After review, `plan/` and `.claude/skills/` can be removed.
