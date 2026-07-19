/**
 * Validates `data` against a Zod schema and returns a normalized result
 * instead of throwing, so callers don't need a try/catch for every check.
 *
 * @param {import("zod").ZodTypeAny} schema
 * @param {unknown} data
 * @returns {{ success: true, data: any, errors: null } | { success: false, data: null, errors: Array<{ field: string, message: string }> }}
 */
function validate(schema, data) {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data, errors: null };
  }

  const errors = result.error.issues.map((issue) => ({
    field: issue.path.join(".") || "(root)",
    message: issue.message,
  }));

  return { success: false, data: null, errors };
}

module.exports = validate;
