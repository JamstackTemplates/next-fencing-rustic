# Local verification

- `npm run check` passes 30 tests, type checking and the Next.js static export. Webpack avoids the
  local port binding failure seen with Turbopack’s CSS worker in this environment.
- Chromium captured and reviewed Home, Fences & gates, Projects, Measure, Contact and the custom
  404 in light and dark at 1440 px and 390 px. Additional checks covered a 360 px viewport,
  keyboard focus and navigation, reduced motion, the theme toggle, print and no-JavaScript fallback.
- Browser checks exercised combined fences filters, project filters, shared URLs, back navigation,
  mobile fence-bay scrolling, gate motion and the yard status refresh at a closing boundary.
  The Lake Wendouree map rendered its live tiles.
- At `/preview/`, both Contact configurations kept the public email and phone visible and used full
  document navigation. The configured build requested one bootstrap per visit. The unconfigured
  build used the email fallback. Asset paths, canonicals, sitemap and robots were checked.
- A copy of the checkout without the gallery or plan folders passed the checks. Changing hardwood
  paling to $175/m and the wait to nine working days updated the guide prices on Home and Fences
  & gates and the wait on Home and Contact.
- `node --test jamstacks/config.test.mjs` passes separately for the source-gallery manifest and
  real light and dark captures. The share image measures 1200 × 630.

These checks cover local exports and browser behavior. Live enquiry delivery requires a provisioned
Jamstacks site. The work is local.
