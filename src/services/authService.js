import bcrypt from "bcrypt";
import User from "../models/user.js";

const login = (username, password) => {
  if (username === "admin" && password === "password") {
    return true;
  }
  return false;
};

const register = async (username, password) => {
  if (!username || !password) {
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
