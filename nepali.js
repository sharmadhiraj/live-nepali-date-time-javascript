const NEPALI_YEAR_DAYS = Object.freeze(
    [
        [2000, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2001, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2002, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2003, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2004, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2005, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2006, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2007, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2008, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
        [2009, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2010, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2011, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2012, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
        [2013, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2014, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2015, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2016, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
        [2017, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2018, 31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2019, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2020, 31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
        [2021, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2022, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
        [2023, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2024, 31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
        [2025, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2026, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2027, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2028, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2029, 31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
        [2030, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2031, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2032, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2033, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2034, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2035, 30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
        [2036, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2037, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2038, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2039, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
        [2040, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2041, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2042, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2043, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
        [2044, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2045, 31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2046, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2047, 31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
        [2048, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2049, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
        [2050, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2051, 31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
        [2052, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2053, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
        [2054, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2055, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2056, 31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
        [2057, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2058, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2059, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2060, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2061, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2062, 30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
        [2063, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2064, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2065, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2066, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
        [2067, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2068, 31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2069, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2070, 31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
        [2071, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2072, 31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
        [2073, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2074, 31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
        [2075, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2076, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
        [2077, 31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2078, 31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
        [2079, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2080, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
        [2081, 31, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
        [2082, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2083, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2084, 31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
        [2085, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
        [2086, 31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
        [2087, 31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
        [2088, 30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
        [2089, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
        [2090, 30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30]
    ]
);

const NEPALI_MONTH_NAMES = [
    "", "बैशाख", "जेष्ठ", "असार", "श्रावन", "भाद्र", "असोज",
    "कार्तिक", "मंग्सिर", "पौष", "माघ", "फाल्गुन", "चैत्र"
];

const ENGLISH_MONTH_NAMES = [
    "", "Baisakh", "Jestha", "Asar", "Srawan", "Bhadra", "Aaswin",
    "Kartik", "Mangsir", "Paush", "Magh", "Falgun", "Chaitra"
];

const NEPALI_DAY_NAMES = [
    "", "आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहिबार", "शुक्रबार", "शनिबार"
];

const ENGLISH_DAY_NAMES = [
    "", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
];

const EN_TO_NP_DIGITS = {
    "0": "०", "1": "१", "2": "२", "3": "३", "4": "४",
    "5": "५", "6": "६", "7": "७", "8": "८", "9": "९"
};

const MS_PER_DAY = 86400000;
const BASE_ENGLISH_YEAR = 1944;
const FIRST_NEPALI_YEAR = NEPALI_YEAR_DAYS[0][0];
const LAST_NEPALI_YEAR = NEPALI_YEAR_DAYS[NEPALI_YEAR_DAYS.length - 1][0];
const BASE_NEPALI_MONTH = 9;
const BASE_NEPALI_DAY = 17;

const BASE_EPOCH_DAY = Date.UTC(BASE_ENGLISH_YEAR, 0, 1) / MS_PER_DAY;
const NEPALI_YEAR_START_OFFSETS = buildNepaliYearStartOffsets();
const LAST_EPOCH_DAY = BASE_EPOCH_DAY + NEPALI_YEAR_START_OFFSETS[NEPALI_YEAR_START_OFFSETS.length - 1] - 1;
const LAST_ENGLISH_YEAR = new Date(LAST_EPOCH_DAY * MS_PER_DAY).getUTCFullYear();

let clockInterval = null;
let clockElements = null;
let clockOptions = {};
let renderedDay = null;


function buildNepaliYearStartOffsets() {
    const offsets = [-daysBeforeNepaliMonth(0, BASE_NEPALI_MONTH) - (BASE_NEPALI_DAY - 1)];
    NEPALI_YEAR_DAYS.forEach((row, index) => {
        offsets.push(offsets[index] + yearLength(row));
    });
    return offsets;
}

function yearLength(row) {
    return row.slice(1).reduce((sum, d) => sum + d, 0);
}

function daysBeforeNepaliMonth(yearIndex, month) {
    return NEPALI_YEAR_DAYS[yearIndex].slice(1, month).reduce((sum, d) => sum + d, 0);
}

function epochDayOf(year, month, day) {
    return Date.UTC(year, month - 1, day) / MS_PER_DAY;
}

function weekdayOfEpochDay(epochDay) {
    return new Date(epochDay * MS_PER_DAY).getUTCDay() + 1;
}

function isInteger(value) {
    return Number.isInteger(value);
}

function isGregorianLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function daysInEnglishMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function isDateSupported(year, month, day) {
    if (![year, month, day].every(isInteger)) return false;
    if (month < 1 || month > 12 || day < 1 || day > daysInEnglishMonth(year, month)) return false;
    const epochDay = epochDayOf(year, month, day);
    return epochDay >= BASE_EPOCH_DAY && epochDay <= LAST_EPOCH_DAY;
}

function isNepaliDateSupported(year, month, day) {
    if (![year, month, day].every(isInteger)) return false;
    if (year < FIRST_NEPALI_YEAR || year > LAST_NEPALI_YEAR || month < 1 || month > 12) return false;
    if (day < 1 || day > NEPALI_YEAR_DAYS[year - FIRST_NEPALI_YEAR][month]) return false;
    const epochDay = nepaliToEpochDay(year, month, day);
    return epochDay >= BASE_EPOCH_DAY && epochDay <= LAST_EPOCH_DAY;
}

function nepaliToEpochDay(year, month, day) {
    const yearIndex = year - FIRST_NEPALI_YEAR;
    return BASE_EPOCH_DAY + NEPALI_YEAR_START_OFFSETS[yearIndex] + daysBeforeNepaliMonth(yearIndex, month) + day - 1;
}

function epochDayToNepali(epochDay) {
    const offset = epochDay - BASE_EPOCH_DAY;
    let yearIndex = NEPALI_YEAR_START_OFFSETS.findIndex((start, i) => offset < NEPALI_YEAR_START_OFFSETS[i + 1] && offset >= start);
    let remaining = offset - NEPALI_YEAR_START_OFFSETS[yearIndex];
    let month = 1;
    while (remaining >= NEPALI_YEAR_DAYS[yearIndex][month]) {
        remaining -= NEPALI_YEAR_DAYS[yearIndex][month];
        month++;
    }
    return {year: FIRST_NEPALI_YEAR + yearIndex, month, day: remaining + 1};
}

function describeNepaliDate(nepali, epochDay) {
    const weekday = weekdayOfEpochDay(epochDay);
    const english = `${nepali.year} ${ENGLISH_MONTH_NAMES[nepali.month]} ${nepali.day}, ${ENGLISH_DAY_NAMES[weekday]}`;
    const nepaliText = convertToNepaliDigits(
        `${nepali.year} ${NEPALI_MONTH_NAMES[nepali.month]} ${nepali.day}, ${NEPALI_DAY_NAMES[weekday]}`
    );
    return {
        year: nepali.year,
        month: nepali.month,
        day: nepali.day,
        weekday,
        english,
        nepali: nepaliText,
    };
}

/** English (AD) date to a Nepali (BS) date object, or null when outside the supported range. */
function toNepaliDate(englishYear, englishMonth, englishDay) {
    if (!isDateSupported(englishYear, englishMonth, englishDay)) return null;
    const epochDay = epochDayOf(englishYear, englishMonth, englishDay);
    return describeNepaliDate(epochDayToNepali(epochDay), epochDay);
}

/** Nepali (BS) date to an English (AD) date object, or null when outside the supported range. */
function toEnglishDate(nepaliYear, nepaliMonth, nepaliDay) {
    if (!isNepaliDateSupported(nepaliYear, nepaliMonth, nepaliDay)) return null;
    const epochDay = nepaliToEpochDay(nepaliYear, nepaliMonth, nepaliDay);
    const date = new Date(epochDay * MS_PER_DAY);
    return {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth() + 1,
        day: date.getUTCDate(),
        weekday: weekdayOfEpochDay(epochDay),
    };
}

/** Returns [english text, nepali text] for an English date, or ["Invalid date", "अवैध मिति"]. */
function convertToNepaliDate(englishYear, englishMonth, englishDay) {
    const date = toNepaliDate(englishYear, englishMonth, englishDay);
    return date ? [date.english, date.nepali] : ["Invalid date", "अवैध मिति"];
}

function convertToNepaliDigits(str) {
    return str.replace(/\d/g, d => EN_TO_NP_DIGITS[d]);
}

function padZero(n) {
    return n.toString().padStart(2, "0");
}

function readClockParts(now, timeZone) {
    if (!timeZone) {
        return {
            year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate(),
            hour: now.getHours(), minute: now.getMinutes(), second: now.getSeconds(),
        };
    }
    const parts = {};
    new Intl.DateTimeFormat("en-US", {
        timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
        hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(now).forEach(p => {
        if (p.type !== "literal") parts[p.type] = Number(p.value);
    });
    return parts;
}

function formatClockTime(parts, hour12) {
    const hour = hour12 ? (parts.hour % 12 || 12) : parts.hour;
    const text = `${padZero(hour)}:${padZero(parts.minute)}:${padZero(parts.second)}`;
    return hour12 ? `${text} ${parts.hour < 12 ? "AM" : "PM"}` : text;
}

/**
 * Starts the live clock. Options: {timeZone: "Asia/Kathmandu" (default: device time zone), hour12: false}.
 * Fills the elements with ids DATE_IN_NEPALI, DATE_IN_ENGLISH, TIME_IN_NEPALI and TIME_IN_ENGLISH.
 */
function updateClock(options = {}) {
    clockOptions = options;
    if (clockElements) {
        startClock();
    } else if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            initializeDOMElements();
            startClock();
        }, {once: true});
    } else {
        initializeDOMElements();
        startClock();
    }
}

function stopClock() {
    if (clockInterval) clearInterval(clockInterval);
    clockInterval = null;
}

function initializeDOMElements() {
    clockElements = {
        englishTime: document.getElementById("TIME_IN_ENGLISH"),
        nepaliTime: document.getElementById("TIME_IN_NEPALI"),
        englishDate: document.getElementById("DATE_IN_ENGLISH"),
        nepaliDate: document.getElementById("DATE_IN_NEPALI"),
    };
}

function startClock() {
    stopClock();
    renderedDay = null;
    refreshClock();
    clockInterval = setInterval(refreshClock, 1000);
}

function refreshClock() {
    const parts = readClockParts(new Date(), clockOptions.timeZone);
    const timeString = formatClockTime(parts, clockOptions.hour12 === true);

    if (clockElements.englishTime) clockElements.englishTime.textContent = timeString;
    if (clockElements.nepaliTime) clockElements.nepaliTime.textContent = convertToNepaliDigits(timeString);

    const dayKey = `${parts.year}-${parts.month}-${parts.day}`;
    if (dayKey === renderedDay) return;
    renderedDay = dayKey;
    const [english, nepali] = convertToNepaliDate(parts.year, parts.month, parts.day);
    if (clockElements.englishDate) clockElements.englishDate.textContent = english;
    if (clockElements.nepaliDate) clockElements.nepaliDate.textContent = nepali;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        convertToNepaliDate, toNepaliDate, toEnglishDate, convertToNepaliDigits,
        isDateSupported, isNepaliDateSupported, updateClock, stopClock,
        SUPPORTED_RANGE: {
            firstEnglishYear: BASE_ENGLISH_YEAR, lastEnglishYear: LAST_ENGLISH_YEAR,
            firstNepaliYear: FIRST_NEPALI_YEAR, lastNepaliYear: LAST_NEPALI_YEAR,
        },
    };
}
