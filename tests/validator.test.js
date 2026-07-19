const { validate, rules } = require("../src/validator");

describe("validator", () => {
  test("validate() returns success + parsed data for valid input", () => {
    const result = validate(rules.email, "USER@Example.com");

    expect(result.success).toBe(true);
    expect(result.data).toBe("user@example.com");
    expect(result.errors).toBeNull();
  });

  test("validate() returns normalized errors for invalid input", () => {
    const result = validate(rules.email, "not-an-email");

    expect(result.success).toBe(false);
    expect(result.data).toBeNull();
    expect(result.errors[0]).toHaveProperty("field");
    expect(result.errors[0]).toHaveProperty("message");
  });

  test("password rule enforces length, uppercase, and a number", () => {
    expect(validate(rules.password, "short1").success).toBe(false);
    expect(validate(rules.password, "alllowercase1").success).toBe(false);
    expect(validate(rules.password, "NoNumberHere").success).toBe(false);
    expect(validate(rules.password, "Valid123Password").success).toBe(true);
  });

  test("mongoId rule validates 24-char hex ids", () => {
    expect(validate(rules.mongoId, "507f1f77bcf86cd799439011").success).toBe(true);
    expect(validate(rules.mongoId, "not-an-id").success).toBe(false);
  });

  test("uuid rule validates standard UUIDs", () => {
    expect(validate(rules.uuid, "123e4567-e89b-12d3-a456-426614174000").success).toBe(true);
    expect(validate(rules.uuid, "not-a-uuid").success).toBe(false);
  });

  test("pagination rule coerces and defaults query params", () => {
    const result = validate(rules.pagination, { page: "2" });
    expect(result.success).toBe(true);
    expect(result.data).toEqual({ page: 2, limit: 10 });
  });
});
