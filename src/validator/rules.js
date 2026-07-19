const { z } = require("zod");

/** Standard email address. */
const email = z.string().trim().toLowerCase().email("Invalid email address");

/**
 * A reasonably strong password: at least 8 characters, one uppercase
 * letter and one number.
 */
const password = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number");

/** MongoDB-style ObjectId (24 hex characters). */
const mongoId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

/** Standard UUID. */
const uuid = z.string().uuid("Invalid UUID");

/** Common `page`/`limit` query-string pagination params. */
const pagination = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

module.exports = {
  email,
  password,
  mongoId,
  uuid,
  pagination,
};
