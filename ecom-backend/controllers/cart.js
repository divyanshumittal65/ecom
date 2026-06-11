const cartModel =
  require("../models/cart");

const addItem = (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;

  cartModel.findCartItem(
    userId,
    productId,
    (err, results) => {
      if (err) {
        return res
          .status(500)
          .json(err);
      }

      if (results.length > 0) {
        cartModel.increaseQuantity(
          userId,
          productId,
          (err) => {
            if (err) {
              return res
                .status(500)
                .json(err);
            }

            return res.json({
              message:
                "Quantity updated",
            });
          }
        );
      } else {
        cartModel.addToCart(
          userId,
          productId,
          (err) => {
            if (err) {
              return res
                .status(500)
                .json(err);
            }

            return res.json({
              message:
                "Added to cart",
            });
          }
        );
      }
    }
  );
};

const getCart = (
  req,
  res
) => {
  cartModel.getCartByUser(
    req.user.id,
    (err, items) => {
      if (err) {
        return res
          .status(500)
          .json(err);
      }

      return res.json(items);
    }
  );
};
const increaseItem = (req, res) => {
  const userId = req.user.id;
  const { productId } = req.params;

  cartModel.increaseQuantity(
    userId,
    productId,
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      return res.json({
        message: "Quantity increased",
      });
    }
  );
};

const decreaseItem = (req, res) => {
  const userId = req.user.id;
  const { productId } = req.params;

  cartModel.decreaseQuantity(
    userId,
    productId,
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      return res.json({
        message: "Quantity decreased",
      });
    }
  );
};
const removeItem = (
  req,
  res
) => {
  cartModel.removeCartItem(
    req.params.id,
    (err) => {
      if (err) {
        return res
          .status(500)
          .json(err);
      }

      return res.json({
        message:
          "Item removed",
      });
    }
  );
};

module.exports = {
  addItem,
  getCart,
  removeItem,
  increaseItem,
  decreaseItem
};