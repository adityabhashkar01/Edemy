import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { serverURL } from "../App";
import axios from "axios";
import { ClipLoader } from "react-spinners";

const VerifyOTP = () => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email; // Get email from navigation state

  // If user tries to open page directly without email
  useEffect(() => {
    if (!email) {
      toast.error("Email not provided. Please try again.");
      navigate("/forget-password");
    }
  }, [email, navigate]);

  const handleVerifyOTP = async (e) => {
    try {
      e.preventDefault();
      setIsLoading(true);

      const response = await axios.post(
        `${serverURL}/api/auth/verify-otp`,
        {
          email,
          otp,
        },
        { withCredentials: true }
      );

      toast.success(response.data.message);
      setIsLoading(false);

      // Navigate to reset password page with email
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      console.error("Error verifying OTP:", err);
      toast.error(err.response?.data?.message || "Failed to verify OTP.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">
          Enter OTP
        </h1>

        <form onSubmit={handleVerifyOTP} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="otp" className="text-sm text-gray-700 pb-2">
              Please enter the 4-digit OTP sent to your email address
            </Label>
            <Input
              id="otp"
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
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
              "Verify OTP"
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

export default VerifyOTP;
