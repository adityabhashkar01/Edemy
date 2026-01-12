import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import { serverURL } from "../../App";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import { addLecture } from "../../redux/lectureSlice";
import { useDispatch } from "react-redux";

const CreateLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [isFree, setIsFree] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setVideoFile(e.target.files[0]);
    }
  };
  const { courseId } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!lectureTitle) {
      toast.error("Lecture title is required");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("lectureTitle", lectureTitle);
    formData.append("isPreviewFree", isFree);

    if (videoFile) {
      formData.append("video", videoFile);
    }

    try {
      const response = await axios.post(
        `${serverURL}/api/lecture/create-lecture/${courseId}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log(response.data);
      setLoading(false);
      dispatch(addLecture(response.data.lecture));
      toast.success("Lecture created successfully");
      navigate(`/lectures/${courseId}`);
    } catch (err) {
      console.error(err);
      setLoading(false);
      toast.error("Failed to create lecture");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(`/lectures/${courseId}`)}
          >
            <i className="fa-solid fa-arrow-left w-5 h-5 pt-1 text-gray-700 cursor-pointer"></i>
          </Button>
          <h1 className="text-2xl font-bold text-gray-800">
            Create Course Lecture
          </h1>
        </div>

        {/* Form Fields */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Lecture Title */}
          <div className="space-y-2">
            <Label
              htmlFor="lecture-title"
              className="text-sm font-medium text-gray-700"
            >
              Lecture Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="lecture-title"
              type="text"
              className="w-full"
              value={lectureTitle}
              onChange={(e) => setLectureTitle(e.target.value)}
              placeholder="Enter lecture title"
            />
          </div>

          {/* Video Upload */}
          <div className="space-y-2">
            <Label
              htmlFor="video-upload"
              className="text-sm font-medium text-gray-700"
            >
              Video <span className="text-red-500">*</span>
            </Label>
            <div className="flex items-center gap-4 border-2  border-gray-200 p-2 rounded-lg">
              <Label htmlFor="video-upload" className="cursor-pointer">
                <div className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded text-sm font-medium">
                  Choose File
                </div>
              </Label>
              <span className="text-black text-sm">
                {videoFile ? videoFile.name : "No file chosen"}
              </span>
              <input
                id="video-upload"
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Free Checkbox */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="is-free"
              checked={isFree}
              onCheckedChange={() => setIsFree(!isFree)}
            />
            <Label
              htmlFor="is-free"
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              Is this Video FREE
            </Label>
          </div>

          <Button
            className="w-full bg-black hover:bg-gray-800 text-white font-medium py-6"
            disabled={loading}
          >
            {loading ? (
              <ClipLoader size={20} color={"#ffffff"} />
            ) : (
              "Create Lecture"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CreateLecture;
