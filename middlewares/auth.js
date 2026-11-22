const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../utils/config");
const { STATUS_CODES } = require("../utils/errors");

const auth = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    res.status(STATUS_CODES.UNAUTHORIZED).send({
      message: "Authorization required",
    });
    return;
  }

  const token = authorization.split(" ")[1];

  try {
    req.user = jwt.verify(token, JWT_SECRET);
  } catch (error) {
    res.status(STATUS_CODES.UNAUTHORIZED).send({
      message: "Invalid or expired token",
    });
    return;
  }

  next();
};

module.exports = auth;
