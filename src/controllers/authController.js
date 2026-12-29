import * as authService from "../services/authService.js";

export const login = async (req, res) => {
  console.log("Content-Type:", req.headers["content-type"]);
  console.log("Request body:", req.body);

  const { username, password } = req.body;

  const isAuthenticated = await authService.login(username, password);

  if (isAuthenticated) {
    return res.status(200).json({
      message: "Login successful",
      token: isAuthenticated,
    });
  }

  return res.status(401).json({ message: "Invalid credentials" });
};

export const register = async (req, res) => {
  const { username, password } = req.body;

  const isValid = await authService.register(username, password);

  if (isValid) {
    return res.status(201).json({ message: "User registered successfully" });
  }

  return res.status(400).json({ message: "Registration failed" });
};

export const logout = (req, res) => {
  const result = authService.logout();

  res.status(200).json(result);
};
