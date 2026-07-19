const jwt = require("jsonwebtoken");

/**
 * Signs a JWT payload.
 *
 * @param {string | object | Buffer} payload
 * @param {string} secret
 * @param {import("jsonwebtoken").SignOptions} [options]
 * @returns {string}
 */
function signToken(payload, secret, options = {}) {
  if (!secret) {
    throw new Error("A secret is required to sign a token");
  }
  return jwt.sign(payload, secret, options);
}

/**
 * Verifies a JWT and returns its decoded payload.
 * Throws if the token is missing, invalid, malformed or expired.
 *
 * @param {string} token
 * @param {string} secret
 * @param {import("jsonwebtoken").VerifyOptions} [options]
 * @returns {string | import("jsonwebtoken").JwtPayload}
 */
function verifyToken(token, secret, options = {}) {
  if (!secret) {
    throw new Error("A secret is required to verify a token");
  }
  if (!token) {
    throw new Error("No token provided");
  }

  try {
    return jwt.verify(token, secret, options);
  } catch (err) {
    throw new Error(`Invalid or expired token: ${err.message}`);
  }
}

/**
 * Decodes a JWT without verifying its signature.
 * Useful for reading claims off an already-verified/trusted token.
 *
 * @param {string} token
 * @returns {null | string | { [key: string]: any }}
 */
function decodeToken(token) {
  return jwt.decode(token);
}

module.exports = {
  signToken,
  verifyToken,
  decodeToken,
};
