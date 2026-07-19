const dayjs = require("dayjs");

const DEFAULT_FORMAT = "YYYY-MM-DD";

/**
 * Current timestamp as an ISO 8601 string.
 * @returns {string}
 */
function now() {
  return dayjs().toISOString();
}

/**
 * Formats a date into the given format string.
 * @param {string | number | Date} date
 * @param {string} [format]
 * @returns {string}
 */
function formatDate(date, format = DEFAULT_FORMAT) {
  return dayjs(date).format(format);
}

/**
 * Adds an amount of a unit (e.g. "day", "month", "hour") to a date.
 * @param {string | number | Date} date
 * @param {number} amount
 * @param {import("dayjs").ManipulateType} unit
 * @returns {string} ISO 8601 string
 */
function addTime(date, amount, unit) {
  return dayjs(date).add(amount, unit).toISOString();
}

/**
 * Subtracts an amount of a unit from a date.
 * @param {string | number | Date} date
 * @param {number} amount
 * @param {import("dayjs").ManipulateType} unit
 * @returns {string} ISO 8601 string
 */
function subtractTime(date, amount, unit) {
  return dayjs(date).subtract(amount, unit).toISOString();
}

/**
 * Difference between two dates in the given unit (defaults to milliseconds).
 * @param {string | number | Date} dateA
 * @param {string | number | Date} dateB
 * @param {import("dayjs").QUnitType} [unit]
 * @returns {number}
 */
function diff(dateA, dateB, unit = "millisecond") {
  return dayjs(dateA).diff(dayjs(dateB), unit);
}

/**
 * @param {string | number | Date} dateA
 * @param {string | number | Date} dateB
 * @returns {boolean}
 */
function isBefore(dateA, dateB) {
  return dayjs(dateA).isBefore(dayjs(dateB));
}

/**
 * @param {string | number | Date} dateA
 * @param {string | number | Date} dateB
 * @returns {boolean}
 */
function isAfter(dateA, dateB) {
  return dayjs(dateA).isAfter(dayjs(dateB));
}

module.exports = {
  now,
  formatDate,
  addTime,
  subtractTime,
  diff,
  isBefore,
  isAfter,
};
