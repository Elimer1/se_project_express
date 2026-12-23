const { DocumentNotFoundError, CastError, ValidationError } =
  require("mongoose").Error;

const ClothingItem = require("../models/clothingItems");
const { STATUS_CODES, ERROR_MESSAGES } = require("../utils/errors");
const BadRequestError = require("../errors/bad-request-err");
const ForbiddenError = require("../errors/forbidden-err");
const NotFoundError = require("../errors/not-found-err");

const createItem = (req, res, next) => {
  const owner = req.user._id;
  const { name, weather, imageUrl } = req.body;

  ClothingItem.create({ name, weather, imageUrl, owner })
    .then((item) => {
      res.status(STATUS_CODES.CREATED).send({ data: item });
    })
    .catch((e) => {
      if (e instanceof ValidationError) {
        return next(new BadRequestError(ERROR_MESSAGES.BAD_REQUEST));
      }
      return next(e);
    });
};

const getItems = (req, res, next) => {
  ClothingItem.find({})
    .then((items) => res.send({ data: items }))
    .catch(next);
};

const updateItem = (req, res, next) => {
  const { itemId } = req.params;
  const { imageUrl } = req.body;

  ClothingItem.findByIdAndUpdate(itemId, { $set: { imageUrl } }, { new: true })
    .orFail()
    .then((item) => res.send({ data: item }))
    .catch((e) => {
      if (e instanceof DocumentNotFoundError) {
        return next(new NotFoundError(ERROR_MESSAGES.NOT_FOUND));
      }
      if (e instanceof CastError) {
        return next(new BadRequestError(ERROR_MESSAGES.INVALID_ID));
      }
      return next(e);
    });
};

const deleteItem = (req, res, next) => {
  const { itemId } = req.params;

  ClothingItem.findById(itemId)
    .orFail()
    .then((item) => {
      if (item.owner.toString() !== req.user._id.toString()) {
        return next(
          new ForbiddenError("You cannot delete another user's item")
        );
      }
      return ClothingItem.findByIdAndDelete(item._id).then(() => {
        res.send({ message: "Item deleted" });
      });
    })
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

const likeItem = (req, res, next) => {
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $addToSet: { likes: req.user._id } },
    { new: true }
  )
    .orFail()
    .then((item) => res.send({ data: item }))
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

const dislikeItem = (req, res, next) => {
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $pull: { likes: req.user._id } },
    { new: true }
  )
    .orFail()
    .then((item) => res.send({ data: item }))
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

module.exports = {
  createItem,
  getItems,
  updateItem,
  deleteItem,
  likeItem,
  dislikeItem,
};
