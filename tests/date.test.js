const { formatDate, addTime, subtractTime, diff, isBefore, isAfter, now } = require("../src/date");

describe("date", () => {
  test("formatDate() formats using the given pattern", () => {
    expect(formatDate("2024-01-15T00:00:00.000Z", "YYYY-MM-DD")).toBe("2024-01-15");
  });

  test("addTime() adds the given unit to a date", () => {
    const result = addTime("2024-01-01T00:00:00.000Z", 1, "day");
    expect(result).toBe("2024-01-02T00:00:00.000Z");
  });

  test("subtractTime() subtracts the given unit from a date", () => {
    const result = subtractTime("2024-01-02T00:00:00.000Z", 1, "day");
    expect(result).toBe("2024-01-01T00:00:00.000Z");
  });

  test("diff() returns the difference between two dates", () => {
    const days = diff("2024-01-10T00:00:00.000Z", "2024-01-01T00:00:00.000Z", "day");
    expect(days).toBe(9);
  });

  test("isBefore() / isAfter() compare dates correctly", () => {
    expect(isBefore("2024-01-01", "2024-02-01")).toBe(true);
    expect(isAfter("2024-02-01", "2024-01-01")).toBe(true);
  });

  test("now() returns a valid ISO 8601 string", () => {
    expect(() => new Date(now()).toISOString()).not.toThrow();
  });
});
