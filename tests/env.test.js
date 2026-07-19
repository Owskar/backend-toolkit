const fs = require("fs");
const path = require("path");
const os = require("os");
const { z } = require("zod");
const { loadEnv } = require("../src/env");

describe("env", () => {
  let tmpEnvPath;

  beforeEach(() => {
    tmpEnvPath = path.join(os.tmpdir(), `.env.test-${Date.now()}`);
    fs.writeFileSync(tmpEnvPath, "APP_PORT=4000\nAPP_NAME=backend-toolkit\n");
  });

  afterEach(() => {
    fs.unlinkSync(tmpEnvPath);
    delete process.env.APP_PORT;
    delete process.env.APP_NAME;
  });

  test("loadEnv() without a schema returns process.env", () => {
    const env = loadEnv(undefined, { path: tmpEnvPath });
    expect(env.APP_PORT).toBe("4000");
  });

  test("loadEnv() with a schema returns validated + coerced data", () => {
    const schema = z.object({
      APP_PORT: z.coerce.number(),
      APP_NAME: z.string(),
    });

    const env = loadEnv(schema, { path: tmpEnvPath });
    expect(env.APP_PORT).toBe(4000);
    expect(env.APP_NAME).toBe("backend-toolkit");
  });

  test("loadEnv() throws a descriptive error when validation fails", () => {
    const schema = z.object({
      MISSING_REQUIRED_VAR: z.string(),
    });

    expect(() => loadEnv(schema, { path: tmpEnvPath })).toThrow(/Environment validation failed/);
  });
});
