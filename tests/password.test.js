const { hashPassword, comparePassword } = require("../src/password");

describe("password", () => {
  test("hashPassword() produces a hash different from the input", async () => {
    const hash = await hashPassword("Sup3rSecret!");
    expect(hash).not.toBe("Sup3rSecret!");
    expect(typeof hash).toBe("string");
  });

  test("comparePassword() returns true for a matching password", async () => {
    const hash = await hashPassword("Sup3rSecret!");
    await expect(comparePassword("Sup3rSecret!", hash)).resolves.toBe(true);
  });

  test("comparePassword() returns false for a non-matching password", async () => {
    const hash = await hashPassword("Sup3rSecret!");
    await expect(comparePassword("WrongPassword", hash)).resolves.toBe(false);
  });

  test("comparePassword() returns false for missing input instead of throwing", async () => {
    await expect(comparePassword("", "")).resolves.toBe(false);
  });

  test("hashPassword() rejects a missing password", async () => {
    await expect(hashPassword()).rejects.toThrow();
  });
});
