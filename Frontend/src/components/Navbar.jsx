import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { serverURL } from "../App";
import { clearUserData } from "../redux/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await axios.get(`${serverURL}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(clearUserData());
      toast.success("Logout Successfully");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="bg-gray-100 border-b-black px-8 py-4 flex items-center justify-between border-b border-gray-200">
      {/* Logo */}
      <div className="flex items-center ml-5 " onClick={() => navigate("/")}>
        <img src="/favicon.svg" alt="Logo" className="h-10 w-auto" />
        <span className="ml-2 text-3xl font-bold text-gray-800">Edmey</span>
      </div>

      <div className="items-center gap-4  hidden sm:flex">
        {userData?.role === "educator" && (
          <Button
            className="bg-blue-600  hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </Button>
        )}

        <Button
          variant="outline"
          onClick={() => navigate("/all-courses")}
          className="bg-neutral-700 text-white hover:bg-neutral-800 hover:text-white px-6 py-2 rounded-lg cursor-pointer font-medium"
        >
          View Courses
        </Button>

        {!userData && (
          <Button
            className="bg-blue-600  hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        )}
        {userData && (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar className="border-2 border-black cursor-pointer">
                {userData.photoUrl ? (
                  <AvatarImage src={userData.photoUrl} alt={userData?.name} />
                ) : (
                  <AvatarFallback className="bg-black flex text-white items-center justify-center rounded-full cursor-pointer">
                    {userData.name.charAt(0).toUpperCase() || ""}
                  </AvatarFallback>
                )}
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="border-2 border-gray-300 bg-gray-100 mr-3 mt-3 ">
              <DropdownMenuLabel
                className="cursor-pointer rounded-md px-2 py-1 transition-colors hover:bg-blue-100 hover:text-black"
                onClick={() => navigate("/profile")}
              >
                <i className="fa-solid fa-user pr-5"></i>My Profile
              </DropdownMenuLabel>
              <DropdownMenuLabel
                className="cursor-pointer rounded-md px-2 py-1 transition-colors hover:bg-blue-100 hover:text-black"
                onClick={() => navigate("/mycourses")}
              >
                <i className="fa-solid fa-book pr-5"></i>My Courses
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuLabel
                onClick={handleLogout}
                className="cursor-pointer rounded-md px-2 py-1 transition-colors hover:bg-blue-100 hover:text-black"
              >
                <i className="fa-solid fa-right-from-bracket pr-5"></i>Logout
              </DropdownMenuLabel>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
};

export default Navbar;
