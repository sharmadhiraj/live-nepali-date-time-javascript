# Changelog

## Unreleased

- Extend the supported range to BS 2090 (English dates up to 2034-04-13)
- Add toNepaliDate and toEnglishDate (Nepali to English), returning date objects
- Add updateClock options for time zone and 12-hour time, and stopClock
- Add a CommonJS export so it works in Node.js
- Fix wrong Nepali dates in some years (the month length of the previous year was used in Baisakh), for example around 2032 and 2033
- Add a converter form and page metadata to the demo, and deploy it to GitHub Pages
- Add tests that run with node, and CI

## 1.x (2017 to 2026)

- Add live Nepali and English date and time for a web page
- Add one-off English to Nepali date conversion
- Add a browser test page and README
