import express from "express";
import {
  updateProgress,
  getProgress,
} from "../controllers/progressController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/update-progress", authenticate, updateProgress);
router.get("/get-progress/:courseId", authenticate, getProgress);

export default router;
