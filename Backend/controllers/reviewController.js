import Course from "../models/courseModel.js";
import Review from "../models/reviewModel.js";

//Create a new review
export const createReview = async (req, res) => {
  try {
    const { rating, comment, courseId } = req.body;
    const userId = req.userId;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const alreadyReviewed = await Review.findOne({
      course: courseId,
      user: userId,
    });

    if (alreadyReviewed) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this course" });
    }

    const newReview = await Review.create({
      rating,
      comment,
      course: courseId,
      user: userId,
    });

    course.reviews.push(newReview._id);
    await course.save();

    res.status(201).json({ message: "Review created successfully", newReview });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

//Get all reviews
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate("user", "name photoUrl description")
      .populate("course", "title")
      .sort({ reviewAt: -1 });
    res.status(200).json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
