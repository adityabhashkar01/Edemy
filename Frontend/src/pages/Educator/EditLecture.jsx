import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { serverURL } from "../../App";
import {
  setLectureData,
  updateLecture,
  removeLecture,
} from "../../redux/lectureSlice";
import { ClipLoader } from "react-spinners";

const EditLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [isFree, setIsFree] = useState(false);
  const [loading, setLoading] = useState(false);

  const { courseId, lectureId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { lectureData } = useSelector((state) => state.lecture);

  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const response = await axios.get(
          `${serverURL}/api/lecture/get-lecture/${lectureId}`,
          {
            withCredentials: true,
          }
        );

        setLectureTitle(response.data.lectureTitle);
        setIsFree(response.data.isPreviewFree);
        setVideoUrl(response.data.videoUrl || "");
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch lecture details");
      }
    };
    fetchLecture();
  }, [lectureId]);

  const handleEditLecture = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("lectureTitle", lectureTitle);
      formData.append("isPreviewFree", isFree);

      if (videoFile) {
        formData.append("video", videoFile);
      }

      const response = await axios.put(
        `${serverURL}/api/lecture/update-lecture/${courseId}/${lectureId}`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response.data);
      setLoading(false);
      toast.success("Lecture updated successfully");
      dispatch(updateLecture(response.data.lecture));
      navigate("/lectures/" + courseId);
    } catch (err) {
      console.error(err);
      setLoading(false);
      toast.error("Failed to update lecture");
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setVideoFile(e.target.files[0]);
    }
  };

  const handleRemoveLecture = async () => {
    setLoading(true);
    try {
      const { data } = await axios.delete(
        `${serverURL}/api/lecture/delete-lecture/${courseId}/${lectureId}`,
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        setLoading(false);
        dispatch(removeLecture(lectureId));
        navigate("/lectures/" + courseId);
        toast.success("Lecture removed successfully");
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      toast.error("Failed to remove lecture");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-8">
        {/* Header */}
        <div className="flex items-center gap-1 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="hover:bg-gray-200"
          >
            <i className="fa-solid fa-arrow-left w-5 h-5 pt-1.5  cursor-pointer"></i>
          </Button>

          <h2 className="text-2xl font-bold text-gray-800">
            Update Course Lecture
          </h2>
        </div>

        {/* Remove Button */}
        <Button
          variant="destructive"
          className="mb-6"
          onClick={handleRemoveLecture}
        >
          Remove Lecture
        </Button>

        {/* Form */}
        <form onSubmit={handleEditLecture} className="space-y-6">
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
              value={lectureTitle}
              onChange={(e) => setLectureTitle(e.target.value)}
              className="w-full"
              required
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
                {videoFile?.name ||
                  (videoUrl ? "Current video" : "No file chosen")}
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
              onCheckedChange={(checked) => setIsFree(checked)}
            />
            <Label
              htmlFor="is-free"
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              Is this Video FREE
            </Label>
          </div>

          <Button
            disabled={loading}
            className="w-full bg-black hover:bg-gray-800 text-white font-medium py-6"
          >
            {loading ? (
              <ClipLoader size={20} color="#ffffff" />
            ) : (
              "Update Lecture"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default EditLecture;
