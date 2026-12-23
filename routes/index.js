const router = require("express").Router();
const clothingItemsRouter = require("./clothingItems");
const usersRouter = require("./users");
const { ERROR_MESSAGES } = require("../utils/errors");
const { createUser, login } = require("../controllers/users");
const auth = require("../middlewares/auth");
const {
  validateUserBody,
  validateLogin,
} = require("../middlewares/validation");
const NotFoundError = require("../errors/not-found-err");

router.post("/signup", validateUserBody, createUser);
router.post("/signin", validateLogin, login);
router.use("/users", auth, usersRouter);
router.use("/items", clothingItemsRouter);
router.use((req, res, next) =>
  next(new NotFoundError(ERROR_MESSAGES.NOT_FOUND))
);

module.exports = router;
