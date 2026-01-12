import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <Card className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">
        {/* Back Arrow */}
        <div className="mb-8">
          <i
            className="fa-solid fa-arrow-left w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => navigate("/")}
          ></i>
        </div>

        {/* Profile Avatar */}
        <div className="flex justify-center mb-2">
          <Avatar className="w-28 h-28 border-4 border-black">
            {userData?.photoUrl ? (
              <AvatarImage src={userData.photoUrl} alt={userData?.name} />
            ) : (
              <AvatarFallback className="text-2xl bg-gray-300">
                {userData?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            )}
          </Avatar>
        </div>

        {/* Name and Role */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {userData?.name}
          </h1>
          <p className="text-gray-500 text-lg">{userData?.role}</p>
        </div>

        {/* Profile Details */}
        <div className="space-y-4 mb-8">
          <div className="text-gray-700">
            <span className="font-semibold mr-2">Email :</span>{" "}
            {userData?.email}
          </div>
          <div className="text-gray-700">
            <span className="font-semibold mr-2">Bio :</span>{" "}
            {userData?.descriptions || ""}
          </div>
          <div className="text-gray-700">
            <span className="font-semibold mr-2">Enrolled Courses :</span>{" "}
            {userData?.enrolledCourses?.length || 0}
          </div>
        </div>

        {/* Edit Profile Button */}
        <div className="flex justify-center">
          <Button
            className="bg-black text-white hover:bg-gray-800 px-8 py-6 text-base rounded-lg cursor-pointer"
            onClick={() => navigate("/edit-profile")}
          >
            Edit Profile
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
