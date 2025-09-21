const router = require("express").Router();
const clothingItemsRouter = require("./clothingItems");
const usersRouter = require("./users");
const { STATUS_CODES, ERROR_MESSAGES } = require("../utils/errors");

router.use("/users", usersRouter);
router.use("/items", clothingItemsRouter);
router.use((req, res) => {
  res
    .status(STATUS_CODES.NOT_FOUND)
    .send({ message: ERROR_MESSAGES.NOT_FOUND });
});

module.exports = router;
