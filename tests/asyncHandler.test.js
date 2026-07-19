const { asyncHandler } = require("../src/async");

describe("asyncHandler", () => {
  test("calls the wrapped handler with req, res, next", async () => {
    const handler = jest.fn().mockResolvedValue(undefined);
    const wrapped = asyncHandler(handler);

    const req = {};
    const res = {};
    const next = jest.fn();

    await wrapped(req, res, next);

    expect(handler).toHaveBeenCalledWith(req, res, next);
    expect(next).not.toHaveBeenCalled();
  });

  test("forwards a rejected promise to next()", async () => {
    const err = new Error("boom");
    const handler = jest.fn().mockRejectedValue(err);
    const wrapped = asyncHandler(handler);
    const next = jest.fn();

    await wrapped({}, {}, next);

    expect(next).toHaveBeenCalledWith(err);
  });

  test("forwards a synchronously thrown error to next()", async () => {
    const err = new Error("sync boom");
    const handler = jest.fn(() => {
      throw err;
    });
    const wrapped = asyncHandler(handler);
    const next = jest.fn();

    await wrapped({}, {}, next);

    expect(next).toHaveBeenCalledWith(err);
  });

  test("throws if not given a function", () => {
    expect(() => asyncHandler(null)).toThrow(TypeError);
  });
});
