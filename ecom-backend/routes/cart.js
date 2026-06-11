const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  addItem,
  getCart,
  removeItem,
  increaseItem,
  decreaseItem,
} = require("../controllers/cart");

router.post(
  "/",
  auth,
  addItem
);

router.get(
  "/",
  auth,
  getCart
);

router.delete(
  "/:id",
  auth,
  removeItem
);

router.put(
  "/increase/:productId",
  auth,
  increaseItem
);

router.put(
  "/decrease/:productId",
  auth,
  decreaseItem
);

module.exports = router;