import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { serverURL } from "../App";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { auth, provider } from "../utils/Firebase";
import { signInWithPopup } from "firebase/auth";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleOnChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { email, password } = formData;

      if (!email || !password) {
        toast.error("All fields are required");
        return;
      }

      const res = await axios.post(
        `${serverURL}/api/auth/login`,
        {
          ...formData,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Login Successfully");
        dispatch(setUserData(res.data.user));
        setTimeout(() => navigate("/"), 1500);
        setLoading(false);
      } else {
        toast.error(res.data.message);
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      toast.error(err?.message || "Login Failed. Please try again.");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      const user = response.user;

      const userData = {
        name: user.displayName,
        email: user.email,
        photoUrl: user.photoURL,
        role: "",
      };

      const result = await axios.post(
        `${serverURL}/api/auth/google-auth`,
        userData,
        { withCredentials: true }
      );

      if (result.data.success) {
        toast.success("Login Successfully");
        dispatch(setUserData(result.data.user));
        navigate("/");
      } else {
        toast.error(result.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.message || "Google login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex flex-col md:flex-row max-w-3xl md:max-h-[650px] w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-6 lg:p-8">
          <div className="w-full max-w-md">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3 mb-1 text-center">
              Welcome Back
            </h1>
            <p className="text-gray-500 mb-6 sm:mb-8 text-sm text-center">
              Login into your account
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-gray-900 font-semibold text-sm"
                >
                  Email
                </Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleOnChange}
                  placeholder="Your email"
                  className="h-11 bg-gray-50 border-gray-200"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-gray-900 font-semibold text-sm"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    name="password"
                    value={formData.password}
                    onChange={handleOnChange}
                    type={showPassword ? "text" : "password"}
                    placeholder="Your password"
                    className="h-11 bg-gray-50 border-gray-200 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <Button
                className="w-full h-11 bg-black hover:bg-gray-800 text-white font-semibold rounded-md mt-2"
                type="submit"
                disabled={loading}
              >
                {loading ? <ClipLoader size={20} color="#ffffff" /> : "Login"}
              </Button>

              {/* Forget Password Link */}
              <div className="text-center">
                <Link
                  to="/forget-password"
                  className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 my-3">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="text-gray-400 text-xs">Or continue with</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </div>

              {/* Google Login */}
              <Button
                type="button"
                variant="outline"
                className="w-full h-11 gap-2 border-2 border-gray-400 hover:bg-gray-50 rounded-md cursor-pointer"
                onClick={handleGoogleLogin}
              >
                <i className="fab fa-google text-base sm:text-lg"></i>
                <span className="text-gray-700 font-medium text-sm sm:text-base">
                  Google
                </span>
              </Button>

              {/* Signup Link */}
              <p className="text-center text-xs sm:text-sm text-gray-500">
                Don't have an account?{" "}
                <Link
                  to={"/signup"}
                  className="text-gray-900 font-semibold hover:underline"
                >
                  Signup
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* Right Side - Branding */}
        <div className="w-full md:w-1/2 bg-black flex items-center justify-center py-12 md:py-0 min-h-[250px] md:min-h-0">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <span
                className="inline-block"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                <img
                  src="/favicon.svg"
                  alt="Logo"
                  className="w-20 sm:w-24 md:w-25"
                />
              </span>
            </div>

            <h2 className="text-white text-4xl sm:text-4xl md:text-5xl font-medium mb-2">
              Edemy
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
