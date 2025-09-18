const { DocumentNotFoundError, CastError, ValidationError } =
  require("mongoose").Error;

const User = require("../models/user");

const getUsers = (req, res) => {
  User.find({})
    .then((users) => res.status(200).send({ data: users }))
    .catch(() => {
      res.status(500).send({ message: "An error has occurred on the server." });
    });
};

const createUser = (req, res) => {
  const { name, avatar } = req.body;

  User.create({ name, avatar })
    .then((user) => res.status(201).send({ data: user }))
    .catch((err) => {
      if (err instanceof ValidationError) {
        return res.status(400).send({ message: err.message });
      }
      return res
        .status(500)
        .send({ message: "An error has occurred on the server." });
    });
};

const getUserById = (req, res) => {
  const { userId } = req.params;

  User.findById(userId)
    .orFail()
    .then((user) => res.status(200).send(user))
    .catch((err) => {
      if (err instanceof DocumentNotFoundError) {
        return res
          .status(404)
          .send({ message: "Requested resource not found" });
      }
      if (err instanceof CastError) {
        return res.status(400).send({ message: "Invalid ID format." });
      }
      return res
        .status(500)
        .send({ message: "An error has occurred on the server." });
    });
};
module.exports = { getUsers, createUser, getUserById };
