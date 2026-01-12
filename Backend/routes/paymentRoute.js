import express from "express";
import {
  RazorpayOrder,
  verifyPayment,
  razorpayWebhook,
} from "../controllers/orderController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/razorpay-order", authenticate, RazorpayOrder);
router.post("/verify-payment", authenticate, verifyPayment);
router.post(
  "/razorpay-webhook",
  express.raw({ type: "application/json" }),
  razorpayWebhook
);

export default router;
