const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

/**
 * Builds a pagination metadata object for API responses.
 *
 * @param {{ page?: number, limit?: number, totalItems: number }} options
 * @returns {{
 *   page: number,
 *   limit: number,
 *   offset: number,
 *   totalItems: number,
 *   totalPages: number,
 *   hasNextPage: boolean,
 *   hasPrevPage: boolean,
 * }}
 */
function paginate({ page = DEFAULT_PAGE, limit = DEFAULT_LIMIT, totalItems = 0 }) {
  const currentPage = Math.max(1, Math.trunc(Number(page)) || DEFAULT_PAGE);
  const perPage = Math.max(1, Math.trunc(Number(limit)) || DEFAULT_LIMIT);
  const totalPages = totalItems > 0 ? Math.ceil(totalItems / perPage) : 0;
  const offset = (currentPage - 1) * perPage;

  return {
    page: currentPage,
    limit: perPage,
    offset,
    totalItems,
    totalPages,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1 && totalPages > 0,
  };
}

/**
 * Safely parses `page` and `limit` out of a request query object,
 * clamping to sane bounds so a client can't request e.g. limit=999999.
 *
 * @param {{ page?: string | number, limit?: string | number }} [query]
 * @param {{ page?: number, limit?: number, maxLimit?: number }} [defaults]
 * @returns {{ page: number, limit: number }}
 */
function getPaginationParams(query = {}, defaults = {}) {
  const defaultPage = defaults.page || DEFAULT_PAGE;
  const defaultLimit = defaults.limit || DEFAULT_LIMIT;
  const maxLimit = defaults.maxLimit || MAX_LIMIT;

  const parsedPage = Number(query.page);
  const parsedLimit = Number(query.limit);

  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.trunc(parsedPage) : defaultPage;

  const limit =
    Number.isFinite(parsedLimit) && parsedLimit > 0
      ? Math.min(Math.trunc(parsedLimit), maxLimit)
      : defaultLimit;

  return { page, limit };
}

module.exports = {
  paginate,
  getPaginationParams,
};
