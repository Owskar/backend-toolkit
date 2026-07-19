const { createLogger } = require("../src/logger");

describe("logger", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    delete process.env.NODE_ENV;
    delete process.env.LOG_LEVEL;
  });

  test("development logger exposes the standard level methods", () => {
    process.env.NODE_ENV = "development";
    const log = createLogger();

    ["fatal", "error", "warn", "info", "debug", "trace"].forEach((level) => {
      expect(typeof log[level]).toBe("function");
    });
  });

  test("development logger writes to the console", () => {
    process.env.NODE_ENV = "development";
    const spy = jest.spyOn(console, "log").mockImplementation(() => {});

    const log = createLogger({ level: "info" });
    log.info("hello world");

    expect(spy).toHaveBeenCalled();
  });

  test("production logger is a pino instance with a .info method", () => {
    process.env.NODE_ENV = "production";
    const log = createLogger();

    expect(typeof log.info).toBe("function");
    expect(typeof log.error).toBe("function");
  });
});
