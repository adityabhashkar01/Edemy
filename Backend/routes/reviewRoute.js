import express from "express";
import { createReview, getReviews } from "../controllers/reviewController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create-reviews", authenticate, createReview);
router.get("/get-reviews", getReviews);

export default router;
