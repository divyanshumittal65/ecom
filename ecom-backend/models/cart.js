const db = require("../config/db");
const findCartItem = (
  userId,
  productId,
  callback
) => {
  const query = `
    SELECT *
    FROM cart_items
    WHERE user_id = ?
    AND product_id = ?
  `;

  db.query(
    query,
    [userId, productId],
    callback
  );
};
const increaseQuantity = (
  userId,
  productId,
  callback
) => {
  const query = `
    UPDATE cart_items
    SET quantity = quantity + 1
    WHERE user_id = ?
    AND product_id = ?
  `;

  db.query(
    query,
    [userId, productId],
    callback
  );
};

const addToCart = (
  userId,
  productId,
  callback
) => {
  const query = `
    INSERT INTO cart_items
    (user_id, product_id, quantity)
    VALUES (?, ?, 1)
  `;

  db.query(
    query,
    [userId, productId],
    callback
  );
};

const getCartByUser = (
  userId,
  callback
) => {
  const query = `
    SELECT *
    FROM cart_items
    WHERE user_id = ?
  `;

  db.query(
    query,
    [userId],
    callback
  );
};

const removeCartItem = (
  id,
  callback
) => {
  const query =
    "DELETE FROM cart_items WHERE id = ?";

  db.query(
    query,
    [id],
    callback
  );
};
const decreaseQuantity = (
  userId,
  productId,
  callback
) => {
  const query = `
    UPDATE cart_items
    SET quantity = quantity - 1
    WHERE user_id = ?
    AND product_id = ?
  `;

  db.query(
    query,
    [userId, productId],
    callback
  );
};
module.exports = {
  addToCart,
  getCartByUser,
  removeCartItem,
  findCartItem,
  increaseQuantity,
  decreaseQuantity,

};