const { DocumentNotFoundError, CastError, ValidationError } =
  require("mongoose").Error;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user");
const { STATUS_CODES, ERROR_MESSAGES } = require("../utils/errors");
const { JWT_SECRET } = require("../utils/config");
const BadRequestError = require("../errors/bad-request-err");
const UnauthorizedError = require("../errors/unauthorized-err");
const NotFoundError = require("../errors/not-found-err");
const ConflictError = require("../errors/conflict-err");

const createUser = (req, res, next) => {
  const { name, avatar, email, password } = req.body;

  if (typeof password !== "string" || password.length === 0) {
    return next(new BadRequestError(ERROR_MESSAGES.BAD_REQUEST));
  }

  return bcrypt
    .hash(password, 10)
    .then((hashedPassword) =>
      User.create({ name, avatar, email, password: hashedPassword })
    )
    .then((user) => {
      const userWithoutPassword = user.toObject();
      delete userWithoutPassword.password;
      res.status(STATUS_CODES.CREATED).send({ data: userWithoutPassword });
    })
    .catch((err) => {
      if (err instanceof ValidationError) {
        return next(new BadRequestError(ERROR_MESSAGES.BAD_REQUEST));
      }
      if (err.code === 11000) {
        return next(new ConflictError("email already exists"));
      }
      return next(err);
    });
};

const getCurrentUser = (req, res, next) => {
  const { _id } = req.user;

  User.findById(_id)
    .orFail()
    .then((user) => res.send(user))
    .catch((err) => {
      if (err instanceof DocumentNotFoundError) {
        return next(new NotFoundError(ERROR_MESSAGES.NOT_FOUND));
      }
      if (err instanceof CastError) {
        return next(new BadRequestError(ERROR_MESSAGES.INVALID_ID));
      }
      return next(err);
    });
};

const login = (req, res, next) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return next(new BadRequestError(ERROR_MESSAGES.BAD_REQUEST));
  }

  return User.findUserByCredentials(email, password)
    .then((user) =>
      jwt.sign({ _id: user._id }, JWT_SECRET, { expiresIn: "7d" })
    )
    .then((token) => {
      res.send({ token });
    })
    .catch((err) => {
      if (err.statusCode === STATUS_CODES.UNAUTHORIZED) {
        return next(new UnauthorizedError(err.message));
      }
      return next(err);
    });
};

const updateCurrentUser = (req, res, next) => {
  const { _id } = req.user;
  const { name, avatar } = req.body;

  User.findByIdAndUpdate(
    _id,
    { name, avatar },
    { new: true, runValidators: true }
  )
    .orFail()
    .then((updatedUser) => {
      res.send(updatedUser);
    })
    .catch((err) => {
      if (err instanceof DocumentNotFoundError) {
        return next(new NotFoundError(ERROR_MESSAGES.NOT_FOUND));
      }
      if (err instanceof CastError || err instanceof ValidationError) {
        return next(new BadRequestError(ERROR_MESSAGES.BAD_REQUEST));
      }
      return next(err);
    });
};

module.exports = {
  createUser,
  getCurrentUser,
  login,
  updateCurrentUser,
};
