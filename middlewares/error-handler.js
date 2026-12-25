const { isCelebrateError } = require("celebrate");
const { ERROR_MESSAGES, STATUS_CODES } = require("../utils/errors");

const errorHandler = (err, req, res, next) => {
  const status = isCelebrateError(err)
    ? STATUS_CODES.BAD_REQUEST
    : err.statusCode || err.status || STATUS_CODES.INTERNAL_SERVER_ERROR;
  const message =
    err.type === "entity.parse.failed" || err instanceof URIError
      ? ERROR_MESSAGES.BAD_REQUEST
      : err.message;
  res.status(status).json({
    message:
      status === STATUS_CODES.INTERNAL_SERVER_ERROR
        ? ERROR_MESSAGES.SERVER_ERROR
        : message,
  });
};

module.exports = errorHandler;
