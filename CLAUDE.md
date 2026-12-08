# live-nepali-date-time-javascript

Dependency-free `nepali.js`: live Nepali date and time clock plus AD/BS conversion, as a browser global and a CommonJS module.

## Commands

- `npm test`: node tests (`test/nepali.node.test.js`), includes a round trip over the whole supported range.
- Browser checks: open `index.html` (demo) and `test/index.test.html` (browser test page).

## Layout

- `nepali.js`: year table (`NEPALI_YEAR_DAYS`, BS 2000 to 2090), conversion, clock. One file, no build.
- `index.html`: demo and Pages site. `llms.txt`, `robots.txt`, `sitemap.xml` are deployed with it.

## Rules

- Keep the global functions and the four DOM ids working: users include the file with a script tag.
- Extending the range means extending the year table; the tests derive the range from it.
