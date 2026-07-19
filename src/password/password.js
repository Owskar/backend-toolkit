const bcrypt = require("bcryptjs");

const DEFAULT_SALT_ROUNDS = 10;

/**
 * Hashes a plain-text password.
 *
 * @param {string} password
 * @param {number} [saltRounds]
 * @returns {Promise<string>}
 */
async function hashPassword(password, saltRounds = DEFAULT_SALT_ROUNDS) {
  if (!password || typeof password !== "string") {
    throw new Error("A non-empty password string is required");
  }
  return bcrypt.hash(password, saltRounds);
}

/**
 * Compares a plain-text password against a bcrypt hash.
 *
 * @param {string} password
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
async function comparePassword(password, hash) {
  if (!password || !hash) {
    return false;
  }
  return bcrypt.compare(password, hash);
}

module.exports = {
  hashPassword,
  comparePassword,
};
