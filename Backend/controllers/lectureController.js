import Course from "../models/courseModel.js";
import Lecture from "../models/lectureModel.js";
import User from "../models/userModel.js";

//create lecture
export const createLecture = async (req, res) => {
  try {
    const { lectureTitle, isPreviewFree } = req.body;
    const { courseId } = req.params;

    if (!lectureTitle || !courseId) {
      return res.status(400).json({
        message: "Lecture title and courseId are required",
      });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    // Get video URL from Cloudinary
    const videoUrl = req.file ? req.file.path : null;

    // Create lecture
    const lecture = await Lecture.create({
      lectureTitle,
      videoUrl,
      isPreviewFree,
    });

    //  Push lecture into course
    course.lectures.push(lecture._id);
    await course.save();
    await course.populate("lectures");

    // --- PRODUCTION FIX: Update progress for all enrolled users ---
    const enrolledUsers = await User.find({
      "enrolledCourses.course": courseId,
    });

    for (let user of enrolledUsers) {
      const enrollment = user.enrolledCourses.find(
        (e) => e.course.toString() === courseId
      );
      enrollment.progress = course.lectures.length
        ? Math.floor(
            (enrollment.completedLectures.length / course.lectures.length) * 100
          )
        : 0;

      await user.save(); // optional: use bulkWrite if many users for performance
    }

    return res.status(201).json({
      message: "Lecture created successfully",
      lecture,
    });
  } catch (err) {
    console.error("Create Lecture Error:", err);
    return res.status(500).json({
      message: "Failed to create lecture",
    });
  }
};

//get lectures of a course
export const getCourseLecture = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    await course.populate("lectures");

    return res.status(200).json({ lectures: course.lectures });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch lectures" });
  }
};

// get lecture by id
export const getLectureById = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const lecture = await Lecture.findById(lectureId);

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    return res.status(200).json(lecture);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch lecture" });
  }
};

//Edit lecture
export const updateLecture = async (req, res) => {
  try {
    const { lectureId, courseId } = req.params;
    const { lectureTitle, isPreviewFree } = req.body;

    if (!lectureId || !courseId) {
      return res.status(400).json({
        message: "lectureId and courseId are required",
      });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    lecture.lectureTitle = lectureTitle;
    lecture.isPreviewFree = isPreviewFree;

    if (req.file) {
      lecture.videoUrl = req.file.path; // Cloudinary URL
    }

    await lecture.save();

    await course.populate("lectures");

    return res.status(200).json({
      message: "Lecture updated successfully",
      lecture,
    });
  } catch (err) {
    console.error("Update Lecture Error:", err);
    return res.status(500).json({
      message: "Failed to update lecture",
    });
  }
};

//remove lecture
export const removeLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;

    const lecture = await Lecture.findByIdAndDelete(lectureId);

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    await Course.updateOne(
      { lectures: lectureId },
      { $pull: { lectures: lectureId } }
    );

    return res
      .status(200)
      .json({ success: true, message: "Lecture removed successfully" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to remove lecture" });
  }
};
