const winston = require("winston");
const expressWinston = require("express-winston");

const requestWhitelist = ["method", "httpVersion"];
const requestMessage =
  "HTTP {{req.method}} {{req.route ? req.baseUrl + req.route.path : '(unmatched)'}}";

const messageFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.printf(
    ({ level, message, timestamp }) => `${timestamp} ${level}: ${message}`
  )
);

const requestLogger = expressWinston.logger({
  requestWhitelist,
  msg: requestMessage,
  transports: [
    new winston.transports.Console({
      format: messageFormat,
    }),
    new winston.transports.File({
      filename: "request.log",
      format: winston.format.json(),
    }),
  ],
});

const errorLogger = expressWinston.errorLogger({
  requestWhitelist,
  msg: requestMessage,
  exceptionToMeta: (err) => ({
    error: {
      name: err.name,
      type: err.type,
      statusCode: err.statusCode || err.status,
    },
  }),
  transports: [
    new winston.transports.File({
      filename: "error.log",
      format: winston.format.json(),
    }),
  ],
});

module.exports = {
  requestLogger,
  errorLogger,
};
