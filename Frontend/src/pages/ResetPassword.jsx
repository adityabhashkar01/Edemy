import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "react-hot-toast";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { serverURL } from "../App";
import axios from "axios";
import { ClipLoader } from "react-spinners";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email; // Get email from navigation state

  useEffect(() => {
    if (!email) {
      toast.error("Email not provided. Please try again.");
      navigate("/forget-password");
    }
  }, [email, navigate]);

  const handleResetPassword = async (e) => {
    try {
      e.preventDefault();
      setIsLoading(true);

      const response = await axios.post(
        `${serverURL}/api/auth/reset-password`,
        {
          email,
          password,
          confirmPassword,
        },
        { withCredentials: true }
      );
      toast.success(response.data.message);
      setIsLoading(false);
      navigate("/login");
    } catch (err) {
      console.error("Error resetting password:", err);
      toast.error(err.response?.data?.message || "Failed to reset password.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Reset your Password
        </h1>
        <p className="text-gray-800 mb-4 text-sm ">
          Please enter your new password below.
        </p>

        <form onSubmit={handleResetPassword} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm text-gray-700">
              New password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm text-gray-700">
              Confirm your new password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-black hover:bg-gray-800 text-white font-medium py-6"
            disabled={isLoading}
          >
            {isLoading ? (
              <ClipLoader size={20} color="#ffffff" />
            ) : (
              "Reset Password"
            )}
          </Button>

          <div className="text-center">
            <Link
              to="/login"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
