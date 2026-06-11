const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    userModel.findUserByEmail(
      email,
      async (err, users) => {
        if (err) {
          return res.status(500).json(err);
        }

        if (users.length > 0) {
          return res.status(400).json({
            message:
              "User already exists",
          });
        }

        const hashedPassword =
          await bcrypt.hash(password, 10);

        userModel.createUser(
          name,
          email,
          hashedPassword,
          (err, result) => {
            if (err) {
              return res
                .status(500)
                .json(err);
            }

            return res.status(201).json({
              message:
                "User registered successfully",
            });
          }
        );
      }
    );
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  userModel.getUserByEmail(
    email,
    async (err, users) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (users.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const user = users[0];

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid credentials",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      return res.status(200).json({
        message: "Login successful",
        token,
      });
    }
  );
};
const profile = (req, res) => {
  userModel.getUserById(
    req.user.id,
    (err, users) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (users.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      return res.status(200).json(
        users[0]
      );
    }
  );
};

module.exports = {
  register,
  login,
  profile,
};