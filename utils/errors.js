const STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

const ERROR_MESSAGES = {
  BAD_REQUEST: "Invalid data provided",
  NOT_FOUND: "Requested resource not found",
  INVALID_ID: "Invalid ID format",
  SERVER_ERROR: "An error has occurred on the server.",
};

module.exports = {
  STATUS_CODES,
  ERROR_MESSAGES,
};
