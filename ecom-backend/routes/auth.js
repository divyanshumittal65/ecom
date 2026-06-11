const express = require("express");
const verifyToken =
  require("../middleware/auth");
const router = express.Router();
const {
  register,
  login,
  profile,
} = require("../controllers/auth");
router.post("/login", login);
router.post("/register", register);
router.get(
  "/profile",
  verifyToken,
  profile
);

module.exports = router;