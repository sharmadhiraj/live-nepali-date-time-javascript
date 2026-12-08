# Live Nepali Date Time

Show a live Nepali (Bikram Sambat) date and time on any web page with one script, and convert dates between English (AD)
and Nepali (BS). No dependencies, no build step.

[Live demo](https://sharmadhiraj.github.io/live-nepali-date-time-javascript/)

```
२०८२ पौष १८, शुक्रबार
2082 Paush 18, Friday
०९:२७:२३
09:27:23
```

## Install

Copy `nepali.js` into your project and include it:

```html
<script src="nepali.js"></script>
```

In Node.js: `const nepali = require("./nepali.js");`

## Live clock

Add elements with these ids (use only the ones you need), then call `updateClock()`:

```html
<div id="DATE_IN_NEPALI"></div>
<div id="DATE_IN_ENGLISH"></div>
<div id="TIME_IN_NEPALI"></div>
<div id="TIME_IN_ENGLISH"></div>

<script src="nepali.js"></script>
<script>
    updateClock();
</script>
```

It refreshes every second. Options:

| Option     | Default            | Description                                        |
|------------|--------------------|----------------------------------------------------|
| `timeZone` | device time zone   | IANA name, for example `"Asia/Kathmandu"`          |
| `hour12`   | `false`            | `true` shows `07:06:01 PM` instead of `19:06:01`   |

```js
updateClock({timeZone: "Asia/Kathmandu", hour12: true});
```

`stopClock()` stops it.

## Convert a date

```js
const [english, nepali] = convertToNepaliDate(2026, 1, 2);
// "2082 Paush 18, Friday", "२०८२ पौष १८, शुक्रबार"

toNepaliDate(2026, 4, 14);
// {year: 2083, month: 1, day: 1, weekday: 3, english: "2083 Baisakh 1, Tuesday", nepali: "२०८३ बैशाख १, मंगलबार"}

toEnglishDate(2083, 1, 1);
// {year: 2026, month: 4, day: 14, weekday: 3}
```

| Function                                 | Returns                                                              |
|------------------------------------------|----------------------------------------------------------------------|
| `convertToNepaliDate(year, month, day)`  | `[english text, Nepali text]`, or `["Invalid date", "अवैध मिति"]`      |
| `toNepaliDate(year, month, day)`         | English date to a Nepali date object, or `null`                      |
| `toEnglishDate(year, month, day)`        | Nepali date to an English date object, or `null`                     |
| `isDateSupported(year, month, day)`      | Whether an English date is in range                                  |
| `isNepaliDateSupported(year, month, day)`| Whether a Nepali date is valid and in range                          |
| `convertToNepaliDigits(text)`            | `text` with 0-9 replaced by Nepali digits                            |

`weekday` is 1 (Sunday) to 7 (Saturday). Conversion does not need the DOM.

## Notes

- Supported range: English 1944-01-01 to 2034-04-13 (Nepali 2000 to 2090).
- Time shows in Nepali digits for the Nepali element.

## Testing

`npm test` runs the node tests, including a round trip over every supported day. For the browser, open
`test/index.test.html`.

## Migrating from the earlier version

Nothing breaks: `updateClock()` and `convertToNepaliDate()` work as before. Some dates from earlier versions were one
day off in a few years (see CHANGELOG), so results for those dates change.

## Feedback

Found a wrong date or have an idea? Open an issue or a pull request.
