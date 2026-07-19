const toolkit = require("../src/index");

describe("package entry point", () => {
  test("exports every module's public API", () => {
    const expectedExports = [
      "success",
      "error",
      "asyncHandler",
      "signToken",
      "verifyToken",
      "decodeToken",
      "hashPassword",
      "comparePassword",
      "now",
      "formatDate",
      "addTime",
      "subtractTime",
      "diff",
      "isBefore",
      "isAfter",
      "paginate",
      "getPaginationParams",
      "validate",
      "rules",
      "createLogger",
      "logger",
      "loadEnv",
    ];

    expectedExports.forEach((name) => {
      expect(toolkit).toHaveProperty(name);
    });
  });
});
