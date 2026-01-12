import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { serverURL } from "../App";
import { toast } from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import { setUserData } from "@/redux/userSlice";

const EditProfile = () => {
  const navigate = useNavigate();

  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(userData?.name || "");
  const [description, setDescription] = useState(userData?.descriptions || "");
  const [photoUrl, setPhotoUrl] = useState(null);

  const formData = new FormData();
  formData.append("name", name);
  formData.append("descriptions", description);
  if (photoUrl) {
    formData.append("photo", photoUrl);
  }

  const handleEditProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${serverURL}/api/user/profile`,
        formData,
        { withCredentials: true }
      );
      dispatch(setUserData(response.data.user));
      setLoading(false);
      toast.success("Profile updated successfully");
      navigate("/");
    } catch (error) {
      setLoading(false);
      toast.error("Failed to update profile");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow-sm p-6 md:p-8 ">
        {/* Header with Back Arrow */}
        <i
          className="fa-solid fa-arrow-left w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity"
          onClick={() => navigate("/profile")}
        ></i>
        <h2 className="text-2xl font-bold text-center mb-6">Edit Profile</h2>
        <form className="space-y-6" onSubmit={handleEditProfile}>
          {/* Avatar Section */}
          <div className="flex flex-col items-center mb-6">
            <Avatar className="w-28 h-28 border-4 border-black">
              {userData?.photoUrl ? (
                <AvatarImage src={userData.photoUrl} alt={userData?.name} />
              ) : (
                <AvatarFallback className="text-2xl bg-gray-300">
                  {userData?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              )}
            </Avatar>

            {/* File Input for Avatar */}
            <div className="w-full">
              <Label
                htmlFor="avatar"
                className="text-sm font-medium text-gray-700"
              >
                Select Avatar
              </Label>
              <Input
                id="avatar"
                type="file"
                accept="image/*"
                className="mt-1.5 cursor-pointer"
                onChange={(e) => setPhotoUrl(e.target.files[0])}
              />
            </div>
          </div>

          {/* Full Name */}
          <div>
            <Label
              htmlFor="userName"
              className="text-sm font-medium text-gray-700"
            >
              Full Name
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              className="mt-1.5 border-gray-900 rounded-md"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <Label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={userData?.email || ""}
              className="mt-1.5 bg-gray-100 border-gray-300 rounded-md"
              disabled
            />
          </div>

          {/* Description */}
          <div>
            <Label
              htmlFor="description"
              className="text-sm font-medium text-gray-700"
            >
              Description
            </Label>
            <Textarea
              id="description"
              name="description"
              value={description}
              className="mt-1.5 border-gray-300 rounded-md min-h-[120px] resize-none"
              placeholder="Tell us about yourself"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Save Changes Button */}
          <Button
            type="submit"
            className="w-full bg-black text-white hover:bg-gray-800 py-6 text-base rounded-md font-medium"
            disabled={loading}
          >
            {loading ? (
              <ClipLoader size={30} color="#ffffff" />
            ) : (
              "Save Changes"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
