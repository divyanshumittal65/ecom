const db = require("../config/db");

const findUserByEmail = (email, callback) => {
  const query =
    "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], callback);
};
const getUserByEmail = (email, callback) => {
  const query =
    "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], callback);
};

const createUser = (
  name,
  email,
  password,
  callback
) => {
  const query =
    "INSERT INTO users(name,email,password) VALUES(?,?,?)";

  db.query(
    query,
    [name, email, password],
    callback
  );

};
const getUserById = (id, callback) => {
  const query =
    "SELECT id,name,email,created_at FROM users WHERE id = ?";

  db.query(query, [id], callback);
};
module.exports = {
  findUserByEmail,
  createUser,
  getUserByEmail,
  getUserById,
};