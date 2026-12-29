import express from "express";
import { login, register, logout } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);

router.post("/register", register);

router.post("/logout", logout);

router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Profile retrieved successfully",
    user: req.user,
  });
});

export default router;
