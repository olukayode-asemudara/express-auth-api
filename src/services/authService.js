import bcrypt from "bcrypt";
import User from "../models/user.js";

const login = async (username, password) => {
  if (!username || !password) {
    return false;
  }

  const user = await User.findOne({ username });

  if (!user) {
    return false;
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  return isPasswordValid;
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
