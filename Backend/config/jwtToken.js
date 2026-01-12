import jwt from "jsonwebtoken";

export const generateToken = (userId, role) => {
  try {
    const token = jwt.sign({ id: userId, role: role }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    return token;
  } catch (error) {
    console.error("Error generating JWT token:", error);
  }
};
