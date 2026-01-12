import User from "../models/userModel.js";
import Course from "../models/courseModel.js";

export const updateProgress = async (req, res) => {
  try {
    const { courseId, lectureId } = req.body;

    // find the user
    const user = await User.findById(req.userId);

    // find the enrolled courses
    const enrolledCourses = user.enrolledCourses.find(
      (c) => c.course.toString() === courseId
    );

    if (!enrolledCourses) {
      return res
        .status(404)
        .json({ success: false, message: "Not enrolled in this course" });
    }

    // mark lecture as completed
    if (!enrolledCourses.completedLectures.includes(lectureId)) {
      enrolledCourses.completedLectures.push(lectureId);
    }

    //get total lectures from the course
    const course = await Course.findById(courseId);
    const totalLectures = course.lectures.length;

    // Update the progress
    enrolledCourses.progress = Math.round(
      (enrolledCourses.completedLectures.length / totalLectures) * 100
    );

    // Update last watched lecture
    enrolledCourses.lastWatchedLecture = lectureId;

    await user.save(); // save the progress

    res.status(200).json({
      success: true,
      progress: enrolledCourses.progress,
      completedLectures: enrolledCourses.completedLectures,
    });
    console.log("Progress updated successfully");
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "An error occurred while updating progress",
    });
  }
};

export const getProgress = async (req, res) => {
  try {
    const { courseId } = req.params;

    // find the user
    const user = await User.findById(req.userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // find the enrolled courses
    const enrolledCourses = user.enrolledCourses.find(
      (c) => c.course._id.toString() === courseId
    );

    if (!enrolledCourses) {
      return res
        .status(404)
        .json({ success: false, message: "Not enrolled in this course" });
    }

    res.status(200).json({
      success: true,
      progress: enrolledCourses.progress,
      completedLectures: enrolledCourses.completedLectures,
      lastWatchedLecture: enrolledCourses.lastWatchedLecture,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Error in fetching course progress",
    });
  }
};
