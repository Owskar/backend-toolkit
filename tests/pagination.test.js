const { paginate, getPaginationParams } = require("../src/pagination");

describe("pagination", () => {
  test("paginate() computes correct metadata", () => {
    const result = paginate({ page: 2, limit: 10, totalItems: 25 });

    expect(result).toEqual({
      page: 2,
      limit: 10,
      offset: 10,
      totalItems: 25,
      totalPages: 3,
      hasNextPage: true,
      hasPrevPage: true,
    });
  });

  test("paginate() reports no next page on the last page", () => {
    const result = paginate({ page: 3, limit: 10, totalItems: 25 });
    expect(result.hasNextPage).toBe(false);
    expect(result.hasPrevPage).toBe(true);
  });

  test("paginate() falls back to sane defaults for invalid input", () => {
    const result = paginate({ page: -5, limit: 0, totalItems: 10 });
    expect(result.page).toBe(1);
    expect(result.limit).toBe(10);
  });

  test("getPaginationParams() parses query strings", () => {
    expect(getPaginationParams({ page: "3", limit: "20" })).toEqual({ page: 3, limit: 20 });
  });

  test("getPaginationParams() falls back to defaults for missing/invalid values", () => {
    expect(getPaginationParams({})).toEqual({ page: 1, limit: 10 });
    expect(getPaginationParams({ page: "abc", limit: "-1" })).toEqual({ page: 1, limit: 10 });
  });

  test("getPaginationParams() clamps limit to maxLimit", () => {
    expect(getPaginationParams({ limit: "9999" }, { maxLimit: 100 })).toEqual({
      page: 1,
      limit: 100,
    });
  });
});
