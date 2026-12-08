const {test} = require("node:test");
const assert = require("node:assert/strict");
const nepali = require("../nepali.js");

const knownDates = [
    {ad: [2026, 1, 2], english: "2082 Paush 18, Friday", nepali: "२०८२ पौष १८, शुक्रबार"},
    {ad: [2025, 12, 31], english: "2082 Paush 16, Wednesday", nepali: "२०८२ पौष १६, बुधबार"},
    {ad: [2000, 5, 20], english: "2057 Jestha 7, Saturday", nepali: "२०५७ जेष्ठ ७, शनिबार"},
    {ad: [2026, 4, 14], english: "2083 Baisakh 1, Tuesday", nepali: "२०८३ बैशाख १, मंगलबार"},
    {ad: [2024, 2, 29], english: "2080 Falgun 17, Thursday", nepali: "२०८० फाल्गुन १७, बिहिबार"},
    {ad: [2015, 4, 25], english: "2072 Baisakh 12, Saturday", nepali: "२०७२ बैशाख १२, शनिबार"},
    {ad: [2026, 1, 1], english: "2082 Paush 17, Thursday", nepali: "२०८२ पौष १७, बिहिबार"},
    {ad: [2025, 4, 14], english: "2082 Baisakh 1, Monday", nepali: "२०८२ बैशाख १, सोमबार"},
    {ad: [2024, 4, 13], english: "2081 Baisakh 1, Saturday", nepali: "२०८१ बैशाख १, शनिबार"},
    {ad: [1944, 1, 1], english: "2000 Paush 17, Saturday", nepali: "२००० पौष १७, शनिबार"},
];

test("convertToNepaliDate matches known dates", () => {
    for (const {ad, english, nepali: np} of knownDates) {
        assert.deepEqual(nepali.convertToNepaliDate(...ad), [english, np], ad.join("-"));
    }
});

test("toNepaliDate returns a structured date", () => {
    const date = nepali.toNepaliDate(2026, 4, 14);
    assert.equal(date.year, 2083);
    assert.equal(date.month, 1);
    assert.equal(date.day, 1);
    assert.equal(date.weekday, 3);
});

test("toEnglishDate converts back", () => {
    assert.deepEqual(nepali.toEnglishDate(2083, 1, 1), {year: 2026, month: 4, day: 14, weekday: 3});
});

test("every supported day round-trips and advances one day at a time", () => {
    const {firstEnglishYear, lastEnglishYear} = nepali.SUPPORTED_RANGE;
    let previous = null;
    let converted = 0;
    for (let t = Date.UTC(firstEnglishYear, 0, 1); t <= Date.UTC(lastEnglishYear, 11, 31); t += 86400000) {
        const d = new Date(t);
        const ad = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
        const bs = nepali.toNepaliDate(...ad);
        if (!bs) continue;
        converted++;
        assert.deepEqual(
            nepali.toEnglishDate(bs.year, bs.month, bs.day),
            {year: ad[0], month: ad[1], day: ad[2], weekday: bs.weekday},
            ad.join("-"),
        );
        if (previous) {
            const nextDay = bs.day === previous.day + 1 && bs.month === previous.month && bs.year === previous.year;
            const nextMonth = bs.day === 1 && (bs.month === previous.month + 1 && bs.year === previous.year
                || bs.month === 1 && bs.year === previous.year + 1);
            assert.ok(nextDay || nextMonth, `gap at ${ad.join("-")}`);
            assert.equal(bs.weekday, previous.weekday % 7 + 1);
        }
        previous = bs;
    }
    assert.ok(converted > 32000);
});

test("range edges", () => {
    assert.notEqual(nepali.toNepaliDate(1944, 1, 1), null);
    assert.equal(nepali.toNepaliDate(1943, 12, 31), null);
    assert.notEqual(nepali.toNepaliDate(2033, 12, 31), null);
    assert.notEqual(nepali.toNepaliDate(2034, 4, 13), null);
    assert.equal(nepali.toNepaliDate(2035, 1, 1), null);
    assert.notEqual(nepali.toEnglishDate(2090, 12, 30), null);
});

test("invalid input returns the invalid markers", () => {
    for (const bad of [[2026, 13, 1], [2026, 2, 30], [2023, 2, 29], [2026, 0, 1], [2026, 1.5, 1], ["2026", 1, 1]]) {
        assert.deepEqual(nepali.convertToNepaliDate(...bad), ["Invalid date", "अवैध मिति"], bad.join("-"));
    }
    assert.equal(nepali.toEnglishDate(2082, 1, 32), null);
    assert.equal(nepali.toEnglishDate(1999, 1, 1), null);
});

test("convertToNepaliDigits", () => {
    assert.equal(nepali.convertToNepaliDigits("09:27:23"), "०९:२७:२३");
});
