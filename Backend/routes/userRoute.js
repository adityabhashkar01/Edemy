import express from "express";
import { getUser } from "../controllers/userController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";
import { updateUserProfile } from "../controllers/userController.js";

const router = express.Router();

router.get("/getuser", authenticate, getUser);
router.post(
  "/profile",
  authenticate,
  upload.single("photo"),
  updateUserProfile
);

export default router;
