/**
 * Wraps an async Express (or Express-compatible) route handler so that any
 * rejected promise or thrown error is forwarded to `next`, instead of
 * requiring a try/catch block in every controller.
 *
 * @param {(req: any, res: any, next: any) => Promise<any>} fn
 * @returns {(req: any, res: any, next: any) => void}
 */
function asyncHandler(fn) {
  if (typeof fn !== "function") {
    throw new TypeError("asyncHandler expects a function");
  }

  return async function wrappedHandler(req, res, next) {
    try {
      await fn(req, res, next);
    } catch (err) {
      next(err);
    }
  };
}

module.exports = asyncHandler;
