import express from "express";
import { signup, login, logout } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import {
  sendOTP,
  verifyOTP,
  resetPassword,
  googleAuth,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.post("/signup", signup);
router.get("/logout", logout);
router.post("/verify", authenticate);
router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);
router.post("/reset-password", resetPassword);
router.post("/google-auth", googleAuth);

export default router;
