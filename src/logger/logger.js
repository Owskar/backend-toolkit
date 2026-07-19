const pino = require("pino");
const chalk = require("chalk");

const LEVEL_COLORS = {
  fatal: (text) => chalk.bgRed.white.bold(text),
  error: (text) => chalk.red(text),
  warn: (text) => chalk.yellow(text),
  info: (text) => chalk.cyan(text),
  debug: (text) => chalk.magenta(text),
  trace: (text) => chalk.gray(text),
};

const LEVELS = Object.keys(LEVEL_COLORS);

/**
 * A small, dependency-free (beyond chalk) console logger used in
 * non-production environments so output stays human-readable without
 * needing a `pino-pretty` transport.
 *
 * @param {string} level
 */
function createDevLogger(level) {
  const minLevelIndex =
    LEVELS.indexOf(level) === -1 ? LEVELS.indexOf("info") : LEVELS.indexOf(level);

  const log = (levelName, ...args) => {
    if (LEVELS.indexOf(levelName) > minLevelIndex) return;
    const colorize = LEVEL_COLORS[levelName] || ((text) => text);
    const timestamp = chalk.gray(new Date().toISOString());
    const tag = colorize(`[${levelName.toUpperCase()}]`);
    console.log(timestamp, tag, ...args);
  };

  return {
    level,
    fatal: (...args) => log("fatal", ...args),
    error: (...args) => log("error", ...args),
    warn: (...args) => log("warn", ...args),
    info: (...args) => log("info", ...args),
    debug: (...args) => log("debug", ...args),
    trace: (...args) => log("trace", ...args),
  };
}

/**
 * Creates a logger appropriate for the current environment:
 * - production: a structured JSON `pino` logger, suitable for log
 *   aggregation and shipping.
 * - development/test: a lightweight, colorized console logger.
 *
 * @param {{ level?: string, [key: string]: any }} [options]
 */
function createLogger(options = {}) {
  const { level: levelOption, ...pinoOptions } = options;
  const env = process.env.NODE_ENV || "development";
  const level = levelOption || process.env.LOG_LEVEL || "info";

  if (env === "production") {
    return pino({ level, ...pinoOptions });
  }

  return createDevLogger(level);
}

const logger = createLogger();

module.exports = {
  createLogger,
  logger,
};
