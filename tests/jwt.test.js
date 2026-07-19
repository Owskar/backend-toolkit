const { signToken, verifyToken, decodeToken } = require("../src/jwt");

const SECRET = "test-secret";

describe("jwt", () => {
  test("signToken() + verifyToken() round-trip a payload", () => {
    const token = signToken({ userId: 42 }, SECRET, { expiresIn: "1h" });
    const decoded = verifyToken(token, SECRET);

    expect(decoded.userId).toBe(42);
  });

  test("signToken() throws without a secret", () => {
    expect(() => signToken({ userId: 1 }, undefined)).toThrow();
  });

  test("verifyToken() throws on a tampered/invalid token", () => {
    expect(() => verifyToken("not-a-real-token", SECRET)).toThrow();
  });

  test("verifyToken() throws on an expired token", () => {
    const token = signToken({ userId: 1 }, SECRET, { expiresIn: -1 });
    expect(() => verifyToken(token, SECRET)).toThrow(/expired/i);
  });

  test("decodeToken() reads claims without verifying the signature", () => {
    const token = signToken({ userId: 7 }, SECRET);
    const decoded = decodeToken(token);

    expect(decoded.userId).toBe(7);
  });
});
