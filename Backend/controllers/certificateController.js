import User from "../models/userModel.js";
//import Course from "../models/courseModel";
import { generateCertificate } from "../config/generateCertificate.js";

export const generateCourseCertificate = async (req, res) => {
  try {
    const userId = req.userId;
    const { courseId } = req.params;

    // Fetch user and populate enrolled courses
    const user = await User.findById(userId).populate("enrolledCourses.course");

    // Check if user is enrolled in the course
    const enrollment = user.enrolledCourses.find(
      (e) => e.course && e.course._id.toString() === courseId
    );

    if (!enrollment) {
      return res
        .status(404)
        .json({ message: "User is not enrolled in this course." });
    }

    // Check if course is completed
    if (enrollment.progress < 100) {
      return res.status(400).json({ message: "Course not completed yet." });
    }

    // Check if certificate is already issued
    if (enrollment.certificate.issued) {
      return res.status(200).json({
        message: "Certificate already issued.",
        certificateUrl: enrollment.certificate.certificateUrl,
      });
    }

    // Generate certificate
    const certificate = await generateCertificate({
      userName: user.name,
      courseTitle: enrollment.course.title,
    });

    // Update user's certificate info
    enrollment.certificate = {
      issued: true,
      certificateUrl: certificate,
      issuedAt: new Date(),
    };

    await user.save(); // save the updated user document

    res.status(200).json({
      message: "Certificate generated successfully.",
      certificateUrl: certificate,
    });
  } catch (err) {
    console.error("Certificate generation error:", err);
    res.status(500).json({
      message: "Server Error",
      error: err.message,
    });
  }
};
