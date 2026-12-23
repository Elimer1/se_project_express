const errorHandler = (err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;
  const message =
    status === 500
      ? "An error occurred on the server"
      : err.message || "Internal server error";
  res.status(status).json({ message });
};

module.exports = errorHandler;
