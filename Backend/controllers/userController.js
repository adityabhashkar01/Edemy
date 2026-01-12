import User from "../models/userModel.js";

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("-password")
      .populate({
        path: "enrolledCourses.course", // first populate the course
        populate: { path: "lectures" }, // then populate lectures inside the course
      })
      .populate("enrolledCourses.lastWatchedLecture"); // populate last watched lecture

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch user data" });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { descriptions, name } = req.body;
    let photoUrl;

    if (req.file && req.file.path) {
      photoUrl = req.file.path;
    }

    const user = await User.findByIdAndUpdate(
      userId,
      {
        descriptions,
        name,
        photoUrl,
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res
      .status(200)
      .json({ user, message: "Profile updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to update profile" });
  }
};
