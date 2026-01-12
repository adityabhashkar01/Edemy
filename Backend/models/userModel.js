import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    descriptions: {
      type: String,
      default: "",
    },
    password: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      enum: ["student", "educator"],
      required: true,
    },
    photoUrl: {
      type: String,
      default: "",
    },
    enrolledCourses: [
      {
        course: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Course",
          required: true,
        },
        completedLectures: [
          {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lecture",
          },
        ],
        lastWatchedLecture: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Lecture",
        },
        progress: {
          type: Number,
          default: 0,
        },
        certificate: {
          issued: { type: Boolean, default: false },
          certificateUrl: { type: String, default: "" },
          issuedAt: { type: Date },
        },
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
