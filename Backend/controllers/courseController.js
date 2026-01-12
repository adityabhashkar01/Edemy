import Course from "../models/courseModel.js";
import User from "../models/userModel.js";
import Review from "../models/reviewModel.js";

// Create a new course
export const createCourse = async (req, res) => {
  try {
    const { title, description, category, level, price } = req.body;

    if (!title || !description || !category || !level || !price) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const thumbnailPath = req.file ? req.file.path : null;

    const newCourse = await Course.create({
      title,
      description,
      category,
      level,
      price,
      thumbnail: thumbnailPath,
      isPublished: req.body.isPublished || false,
      creator: req.userId,
    });

    return res.status(201).json({
      success: true,
      course: newCourse,
      message: "Course created successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Course creation failed" });
  }
};

// Get all published courses
export const getPublishedCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true })
      .populate("lectures")
      .populate("reviews");
    if (!courses) {
      return res.status(404).json({ message: "No published courses found" });
    }
    return res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch published courses" });
  }
};

// Get courses created by creator
export const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.userId;
    const courses = await Course.find({ creator: userId }).populate("reviews");
    if (!courses) {
      return res
        .status(404)
        .json({ message: "No courses found for this creator" });
    }
    return res.status(200).json(courses);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch courses for this creator" });
  }
};

// Edit an existing course
export const updateCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const {
      title,
      subTitle,
      description,
      category,
      level,
      price,
      isPublished,
    } = req.body;

    let course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Courses not found" });
    }

    const updateData = {
      title,
      subTitle,
      description,
      category,
      level,
      price,
      isPublished,
    };

    if (req.file && req.file.path) {
      updateData.thumbnail = req.file.path;
    }

    course = await Course.findByIdAndUpdate(courseId, updateData, {
      new: true,
    });

    return res
      .status(200)
      .json({ course, message: "Course updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to update course" });
  }
};

// Get course by ID
export const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId)
      .populate("lectures")
      .populate("reviews");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.status(200).json(course);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch course data" });
  }
};

// Delete a course
export const deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    // Find course first
    const course = await Course.findById(courseId);

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    //  Delete related reviews
    if (course.reviews?.length) {
      await Review.deleteMany({
        _id: { $in: course.reviews },
      });
    }

    // Delete course
    await Course.findByIdAndDelete(courseId);

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete course" });
  }
};

// Get crator by ID
export const getCreatorById = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User is not found" });
    }

    return res.status(200).json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to fetch creator" });
  }
};
