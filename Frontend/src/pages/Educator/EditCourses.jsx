import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { serverURL } from "../../App";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import img from "../../assets/empty.jpg";
import { useSelector, useDispatch } from "react-redux";
import {
  setCourseData,
  updateCourseData,
  removeCourse,
} from "../../redux/courseSlice";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EditCourses = () => {
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    category: "",
    level: "",
    price: "",
    isPublished: false,
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(img);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const { courseData } = useSelector((state) => state.course);

  const navigate = useNavigate();
  const { courseId } = useParams();

  useEffect(() => {
    const fetchCourseData = async () => {
      setLoading(true);

      try {
        const response = await axios.get(
          `${serverURL}/api/course/get-course/${courseId}`,
          { withCredentials: true }
        );

        setFormData({
          title: response.data.title || "",
          description: response.data.description || "",
          category: response.data.category || "",
          level: response.data.level || "",
          price: response.data.price || "",
          isPublished: response.data.isPublished,
        });

        setThumbnail(response.data.thumbnail || null);
        setThumbnailPreview(response.data.thumbnail || img);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.error("Error fetching course data:", err);
        toast.error("Failed to fetch course data");
      }
    };
    fetchCourseData();
  }, [courseId]);

  // Edit the course
  const handleEditCourse = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("level", formData.level);
      data.append("price", formData.price);
      data.append("isPublished", formData.isPublished);

      if (thumbnail) {
        data.append("thumbnail", thumbnail);
      }

      const response = await axios.put(
        `${serverURL}/api/course/update/${courseId}`,
        data,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setLoading(false);
      dispatch(updateCourseData(response.data.course)); // Update Redux store
      navigate("/courses");
      toast.success("Course updated successfully!");
    } catch (err) {
      setLoading(false);
      toast.error("Failed to update course");
    }
  };

  const deleteCourse = async () => {
    setLoading(true);

    try {
      const { data } = await axios.delete(
        `${serverURL}/api/course/delete/${courseId}`,
        { withCredentials: true }
      );
      if (data.success) {
        setLoading(false);
        dispatch(removeCourse(courseId));
        navigate("/courses");
        toast.success("Course deleted successfully!");
      }
    } catch (err) {
      setLoading(false);
      toast.error("Failed to delete course");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const handlePublish = () => {
    setFormData((prev) => ({
      ...prev,
      isPublished: !prev.isPublished,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
              className="hover:bg-gray-200 p-2 rounded-lg transition-colors "
              onClick={() => navigate("/courses")}
            >
              <i className="fa-solid fa-arrow-left w-5 h-5"></i>
            </button>
            <h1 className="text-xl font-semibold text-gray-900">
              Edit Course Details
            </h1>
          </div>
          <Button
            className="bg-black hover:bg-gray-800 text-white px-6"
            onClick={() => navigate(`/lectures/${courseId}`)}
          >
            Go to lectures page
          </Button>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Basic Course Information
            </h2>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-6">
              <Button
                onClick={handlePublish}
                disabled={loading}
                className={`${
                  formData.isPublished
                    ? "bg-red-100 hover:bg-red-200 text-red-700"
                    : "bg-emerald-100 hover:bg-emerald-200 text-emerald-700"
                } font-medium`}
              >
                {formData.isPublished
                  ? "Click to Unpublish"
                  : "Click to Publish"}
              </Button>

              <Button
                type="button"
                className="bg-red-600 hover:bg-red-700 text-white font-medium"
                onClick={deleteCourse}
                disabled={loading}
              >
                Remove Course
              </Button>
            </div>
          </div>

          {/* Form Fields */}
          <form className="space-y-6" onSubmit={handleEditCourse}>
            {/* Title */}
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </Label>
              <Input
                placeholder="Course Title"
                value={formData.title}
                name="title"
                onChange={handleInputChange}
                className="w-full"
              />
            </div>

            {/* Description */}
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </Label>
              <Textarea
                placeholder="Course description"
                value={formData.description}
                name="description"
                onChange={handleInputChange}
                className="w-full min-h-[120px] resize-none"
              />
            </div>

            {/* Category, Level, and Price Row */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    handleSelectChange("category", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Web Development">
                      Web Development
                    </SelectItem>
                    <SelectItem value="App Development">
                      App Development
                    </SelectItem>
                    <SelectItem value="Data Science">Data Science</SelectItem>
                    <SelectItem value="Data Analytics">
                      Data Analytics
                    </SelectItem>
                    <SelectItem value="Ethical Hacking">
                      Ethical Hacking
                    </SelectItem>
                    <SelectItem value="UI UX Designing">
                      UI UX Designing
                    </SelectItem>
                    <SelectItem value="AI/ML">AI/ML</SelectItem>
                    <SelectItem value="AI Tools">AI Tools</SelectItem>
                    <SelectItem value="Others">Others</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Level
                </Label>
                <Select
                  value={formData.level}
                  onValueChange={(value) => handleSelectChange("level", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (INR)
                </Label>
                <Input
                  type="number"
                  placeholder="₹"
                  value={formData.price}
                  name="price"
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
            </div>

            {/* Course Thumbnail */}
            <div>
              <Label className="block text-sm font-medium text-gray-700 my-4">
                Course Thumbnail
              </Label>
              <div className="relative w-52 h-36 border-2 border-gray-300 rounded-lg overflow-hidden bg-white">
                <img
                  src={thumbnailPreview}
                  alt="Course thumbnail"
                  className="w-full h-full object-cover"
                />

                <Label
                  htmlFor="thumbnail-upload"
                  className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <i className="fa-regular fa-pen-to-square h-4 w-4"></i>
                </Label>
                <input
                  id="thumbnail-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleThumbnailChange}
                  className="hidden"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-5 pt-4">
              <Button
                type="button"
                variant="outline"
                className="px-8 bg-gray-100 hover:bg-gray-200 border-2 border-black"
                onClick={() => navigate("/courses")}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-black hover:bg-gray-800 text-white px-8"
                disabled={loading}
              >
                {loading ? (
                  <ClipLoader size={20} color="white" />
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditCourses;
