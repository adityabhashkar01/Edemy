import razorpayInstance from "../config/razorpay.js";
import Course from "../models/courseModel.js";
import User from "../models/userModel.js";
import Crypto from "crypto";

// Create Razorpay Order
export const RazorpayOrder = async (req, res) => {
  try {
    const { courseId } = req.body;
    const course = await Course.findById(courseId);
    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    const options = {
      amount: course.price * 100,
      currency: "INR",
      receipt: `course_${courseId}`,
    };

    const order = await razorpayInstance.orders.create(options);

    res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("Error in RazorpayOrder:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Helper function to enroll user in course and update course's enrolled students
const enrollUser = async (userId, courseId) => {
  const user = await User.findById(userId);
  const course = await Course.findById(courseId);

  if (!user || !course) return;

  //Prevent duplicate enrollments
  const alreadyEnrolled = user.enrolledCourses.some(
    (item) => item.course.toString() === courseId
  );

  if (!alreadyEnrolled) {
    user.enrolledCourses.push({
      course: courseId,
      completedLectures: [],
      progress: 0,
      lastWatchedLecture: null,
    });
    await user.save();
  }

  if (!course.enrolledStudents.includes(userId)) {
    course.enrolledStudents.push(userId);
    await course.save();
  }
};

// Verify Payment and Enroll User
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
      courseId,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = Crypto.createHmac(
      "sha256",
      process.env.RAZORPAY_KEY_SECRET
    )
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" }); // Payment verification failed
    }
    // Now Payment is verified

    // Enroll the user in the course and update the course's enrolled students
    await enrollUser(userId, courseId);

    res.status(200).json({
      success: true,
      message: "Payment verified and enrolled successfully",
    });
  } catch (err) {
    console.error("Error in verifyPayment:", err);
    res
      .status(500)
      .json({ success: false, message: "Payment verification failed" });
  }
};

// Razorpay Webhook Handler
export const razorpayWebhook = async (req, res) => {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    const razorpaySignature = req.headers["x-razorpay-signature"];

    const expectedSignature = Crypto.createHmac("sha256", webhookSecret)
      .update(JSON.stringify(req.body))
      .digest("hex");

    //Verify webhook signature
    if (razorpaySignature !== expectedSignature) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }

    //Parse the webhook payload
    const payload = JSON.parse(req.body.toString());

    //Handle sucessful payment event
    if (payload.event === "payment.captured") {
      const payment = payload.payload.payment.entity;

      const userId = payment.notes.userId;
      const receipt = payment.notes.receipt;
      const courseId = receipt.split("_")[1];

      //Enroll the user in the course
      await enrollUser(userId, courseId);
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Webhook Error:", err);
    res.status(500).json({ success: false });
  }
};
