import express from "express";
import { generateCourseCertificate } from "../controllers/certificateController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/download-certificate/:courseId",
  authenticate,
  generateCourseCertificate
);

export default router;
