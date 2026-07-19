const { success, error } = require("./response");
const { asyncHandler } = require("./async");
const { signToken, verifyToken, decodeToken } = require("./jwt");
const { hashPassword, comparePassword } = require("./password");
const { now, formatDate, addTime, subtractTime, diff, isBefore, isAfter } = require("./date");
const { paginate, getPaginationParams } = require("./pagination");
const { validate, rules } = require("./validator");
const { createLogger, logger } = require("./logger");
const { loadEnv } = require("./env");

module.exports = {
  // response
  success,
  error,

  // async
  asyncHandler,

  // jwt
  signToken,
  verifyToken,
  decodeToken,

  // password
  hashPassword,
  comparePassword,

  // date
  now,
  formatDate,
  addTime,
  subtractTime,
  diff,
  isBefore,
  isAfter,

  // pagination
  paginate,
  getPaginationParams,

  // validator
  validate,
  rules,

  // logger
  createLogger,
  logger,

  // env
  loadEnv,
};
