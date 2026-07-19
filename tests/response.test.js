const { success, error } = require("../src/response");

describe("response", () => {
  test("success() returns a well-formed success payload", () => {
    const result = success({ id: 1 }, "OK", 201);

    expect(result.success).toBe(true);
    expect(result.statusCode).toBe(201);
    expect(result.message).toBe("OK");
    expect(result.data).toEqual({ id: 1 });
    expect(typeof result.timestamp).toBe("string");
  });

  test("success() has sensible defaults", () => {
    const result = success();

    expect(result.success).toBe(true);
    expect(result.statusCode).toBe(200);
    expect(result.message).toBe("Success");
    expect(result.data).toBeNull();
  });

  test("error() returns a well-formed error payload", () => {
    const result = error("Invalid credentials", 401, { field: "password" });

    expect(result.success).toBe(false);
    expect(result.statusCode).toBe(401);
    expect(result.message).toBe("Invalid credentials");
    expect(result.errors).toEqual({ field: "password" });
  });

  test("error() has sensible defaults", () => {
    const result = error();

    expect(result.success).toBe(false);
    expect(result.statusCode).toBe(500);
    expect(result.message).toBe("Something went wrong");
    expect(result.errors).toBeNull();
  });
});
