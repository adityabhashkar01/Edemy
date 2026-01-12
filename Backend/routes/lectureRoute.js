import express from "express";
import {
  createLecture,
  getCourseLecture,
  updateLecture,
  removeLecture,
  getLectureById,
} from "../controllers/lectureController.js";
import { authenticate, authorizeRoles } from "../middleware/authMiddleware.js";
import { uploadVideo } from "../middleware/upload.js";

const router = express.Router();

router.post(
  "/create-lecture/:courseId",
  authenticate,
  authorizeRoles("educator"),
  uploadVideo.single("video"),
  createLecture
);
router.get("/course-lecture/:courseId", authenticate, getCourseLecture);
router.put(
  "/update-lecture/:courseId/:lectureId",
  authenticate,
  authorizeRoles("educator"),
  uploadVideo.single("video"),
  updateLecture
);
router.delete(
  "/delete-lecture/:courseId/:lectureId",
  authenticate,
  authorizeRoles("educator"),
  removeLecture
);

router.get("/get-lecture/:lectureId", authenticate, getLectureById);

export default router;
