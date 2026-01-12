import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/connectDB.js";
import authRoutes from "./routes/authRoute.js";
import userRoutes from "./routes/userRoute.js";
import courseRoutes from "./routes/courseRoute.js";
import lectureRoutes from "./routes/lectureRoute.js";
import paymentRoutes from "./routes/paymentRoute.js";
import progressRoutes from "./routes/progressRoute.js";
import certificateRoutes from "./routes/certificateRoute.js";
import reviewRoute from "./routes/reviewRoute.js";
import path from "path";

const app = express();
const PORT = 5000;

app.use(
  cors({
    origin: ["https://edemy-1.onrender.com", "https://edemy-30n6.onrender.com"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/course", courseRoutes);
app.use("/api/lecture", lectureRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/certificate", certificateRoutes);
app.use("/api/review", reviewRoute);

// for certificate PDF access
app.use(
  "/certificates",
  express.static(path.join(process.cwd(), "certificates"))
);

app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
  connectDB();
});
