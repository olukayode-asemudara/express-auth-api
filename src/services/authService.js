import bcrypt from "bcrypt";
import User from "../models/user.js";
import jwt from "jsonwebtoken";

const login = async (username, password) => {
  if (!username || !password) {
    return false;
  }

  const user = await User.findOne({ username });

  if (!user) {
    return false;
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    return false;
  }

  const token = jwt.sign({ username: user.username }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  return token;
};

const register = async (username, password) => {
  if (!username || !password || username.length < 3 || password.length < 8) {
    return false;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    passwordHash,
  });

  try {
    await user.save();
    return user;
  } catch (error) {
    if (error.code === 11000) {
      return false;
    }

    throw error;
  }
};

const logout = () => {
  return true;
};

export { login, register, logout };
