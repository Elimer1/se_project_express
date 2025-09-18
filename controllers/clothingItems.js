const { DocumentNotFoundError, CastError, ValidationError } =
  require("mongoose").Error;

const ClothingItem = require("../models/clothingItems");

const createItem = (req, res) => {
  const owner = req.user._id;
  const { name, weather, imageUrl } = req.body;

  ClothingItem.create({ name, weather, imageUrl, owner })
    .then((item) => {
      res.status(201).send({ data: item });
    })

    .catch((e) => {
      if (e instanceof ValidationError) {
        return res.status(400).send({ message: "Invalid data provided" });
      }
      return res
        .status(500)
        .send({ message: "An error has occurred on the server." });
    });
};

const getItems = (req, res) => {
  ClothingItem.find({})
    .then((items) => res.status(200).send({ data: items }))
    .catch(() => {
      res.status(500).send({ message: "An error has occurred on the server." });
    });
};

const updateItem = (req, res) => {
  const { itemId } = req.params;
  const { imageUrl } = req.body;

  ClothingItem.findByIdAndUpdate(itemId, { $set: { imageUrl } }, { new: true })
    .orFail()
    .then((item) => res.status(200).send({ data: item }))
    .catch((e) => {
      if (e instanceof DocumentNotFoundError) {
        return res
          .status(404)
          .send({ message: "Requested resource not found" });
      }
      if (e instanceof CastError) {
        return res.status(400).send({ message: "Invalid ID format." });
      }
      return res
        .status(500)
        .send({ message: "An error has occurred on the server." });
    });
};

const deleteItem = (req, res) => {
  const { itemId } = req.params;

  ClothingItem.findByIdAndDelete(itemId)
    .orFail()
    .then(() => {
      res.status(200).send({ message: "Item deleted." });
    })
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

const likeItem = (req, res) => {
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $addToSet: { likes: req.user._id } },
    { new: true }
  )
    .orFail()
    .then((item) => res.status(200).send({ data: item }))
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

const dislikeItem = (req, res) => {
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $pull: { likes: req.user._id } },
    { new: true }
  )
    .orFail()
    .then((item) => res.status(200).send({ data: item }))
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

module.exports = {
  createItem,
  getItems,
  updateItem,
  deleteItem,
  likeItem,
  dislikeItem,
};
