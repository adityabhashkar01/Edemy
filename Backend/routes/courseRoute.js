import express from "express";
import {
  createCourse,
  getPublishedCourses,
  getCreatorCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCreatorById,
} from "../controllers/courseController.js";
import { authenticate, authorizeRoles } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";
import { searchWithAi, simpleSearch } from "../controllers/searchController.js";

const router = express.Router();

router.post(
  "/create",
  upload.single("thumbnail"),
  authenticate,
  authorizeRoles("educator"),
  createCourse
);
router.get("/published-courses", getPublishedCourses);
router.get("/creator-courses", authenticate, getCreatorCourses);
router.delete(
  "/delete/:courseId",
  authenticate,
  authorizeRoles("educator"),
  deleteCourse
);
router.get("/get-course/:courseId", authenticate, getCourseById);
router.put(
  "/update/:courseId",
  authenticate,
  authorizeRoles("educator"),
  upload.single("thumbnail"),
  updateCourse
);
router.post("/creator", authenticate, getCreatorById);

//for searching courses
router.post("/search-ai", searchWithAi);
router.post("/search", simpleSearch);

export default router;
