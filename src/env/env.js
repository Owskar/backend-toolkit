const path = require("path");
const dotenv = require("dotenv");

/**
 * Loads environment variables from a `.env` file (via `dotenv`) and,
 * if a Zod schema is provided, validates `process.env` against it.
 *
 * Throws a descriptive error if validation fails, so misconfiguration
 * is caught at startup rather than deep inside the application.
 *
 * @param {import("zod").ZodTypeAny} [schema] A Zod schema describing the expected env vars.
 * @param {{ path?: string }} [options]
 * @returns {NodeJS.ProcessEnv | Record<string, any>}
 */
function loadEnv(schema, options = {}) {
  dotenv.config({
    path: options.path || path.resolve(process.cwd(), ".env"),
    quiet: true,
  });

  if (!schema) {
    return process.env;
  }

  const result = schema.safeParse(process.env);

  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Environment validation failed: ${message}`);
  }

  return result.data;
}

module.exports = loadEnv;
