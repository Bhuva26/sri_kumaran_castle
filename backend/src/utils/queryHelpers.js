/**
 * Helpers for the pagination / sorting / date-range query parsing that was
 * duplicated across list and analytics endpoints.
 */

// Parse `page` and `limit` query params into pagination values.
const getPagination = (query = {}, defaultLimit = 10) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || defaultLimit;
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

// Build a Mongoose sort object from `sortBy` / `sortOrder` query params.
// Defaults to descending order to match the previous inline behaviour.
const getSort = (query = {}, defaultSortBy = 'createdAt') => {
  const sortBy = query.sortBy || defaultSortBy;
  const sortOrder = (query.sortOrder || 'desc') === 'desc' ? -1 : 1;
  return { [sortBy]: sortOrder };
};

// Build the pagination metadata block returned alongside list responses.
const buildPaginationMeta = (page, limit, total) => ({
  page,
  limit,
  total,
  pages: Math.ceil(total / limit)
});

// Parse `startDate` / `endDate` query params, defaulting to the last N days.
const getDateRange = (query = {}, daysBack = 30) => {
  const { startDate, endDate } = query;
  const start = startDate
    ? new Date(startDate)
    : new Date(new Date().setDate(new Date().getDate() - daysBack));
  const end = endDate ? new Date(endDate) : new Date();
  return { start, end };
};

module.exports = { getPagination, getSort, buildPaginationMeta, getDateRange };
