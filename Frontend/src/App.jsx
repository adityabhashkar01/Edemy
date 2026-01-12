import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
export const serverURL = "https://edemy-30n6.onrender.com";
import getUser from "./customHooks/getUser";
import getCreatorCourses from "./customHooks/getCreatorCourses";
import { Toaster } from "react-hot-toast";
import { Spinner } from "./components/ui/spinner";
import ForgetPassword from "./pages/ForgetPassword";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Dashboard from "./pages/Educator/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import EditCourses from "./pages/Educator/EditCourses";
import Courses from "./pages/Educator/Courses";
import CreateCourse from "./pages/Educator/CreateCourses";
import getPublishedCourse from "./customHooks/getPublishedCourse";
import AllCourses from "./pages/AllCourses";
import CreateLecture from "./pages/Educator/CreateLecture";
import Lectures from "./pages/Educator/Lectures";
import EditLecture from "./pages/Educator/EditLecture";
import ViewCourses from "./pages/ViewCourses";
import ScrollToTop from "./components/ScrollToTop";
import ViewLectures from "./pages/ViewLectures";
import MyEnrolledCourses from "./pages/MyEnrolledCourses";
import getAllReviews from "./customHooks/getAllReviews";
import SearchWithAI from "./pages/SearchWithAI";

function App() {
  getUser();
  getPublishedCourse();
  getCreatorCourses();
  getAllReviews();

  return (
    <>
      <Toaster />
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected routes for authenticated users */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/all-courses" element={<AllCourses />} />
          <Route path="/view-course/:courseId" element={<ViewCourses />} />
          <Route path="/view-lectures/:courseId" element={<ViewLectures />} />
          <Route path="/mycourses" element={<MyEnrolledCourses />} />
          <Route path="/search" element={<SearchWithAI />} />
        </Route>

        {/* Educator-only routes */}
        <Route element={<ProtectedRoute allowRoles={["educator"]} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/edit-course/:courseId" element={<EditCourses />} />
          <Route path="/create-course" element={<CreateCourse />} />
          <Route path="/create-lecture/:courseId" element={<CreateLecture />} />
          <Route path="/lectures/:courseId" element={<Lectures />} />
          <Route
            path="/edit-lecture/:courseId/:lectureId"
            element={<EditLecture />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
