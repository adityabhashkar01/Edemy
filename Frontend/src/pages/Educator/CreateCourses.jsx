import { useState } from "react";
import axios from "axios";
import { Pencil } from "lucide-react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { serverURL } from "../../App";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { addCourse } from "../../redux/courseSlice";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CreateCourse = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    level: "",
    price: "",
    isPublished: "",
  });

  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* Thumbnail handler */
  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setThumbnail(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handlePublish = () => {
    setFormData((prev) => ({
      ...prev,
      isPublished: !prev.isPublished,
    }));
  };

  const handleFormsubmit = async (e) => {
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

      const res = await axios.post(`${serverURL}/api/course/create`, data, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      dispatch(addCourse(res.data.course));
      toast.success(res.data.message);
      navigate("/courses");
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-center justify-start mb-8">
          <div className="flex items-center gap-3">
            <button
              className="hover:bg-gray-200 p-2 rounded-lg transition-colors "
              onClick={() => navigate("/courses")}
            >
              <i className="fa-solid fa-arrow-left w-6 h-6"></i>
            </button>
          </div>
          <h2 className="text-2xl font-bold mb-2 pl-2">Create New Course</h2>
        </div>
        <form onSubmit={handleFormsubmit} className="space-y-6">
          {/* Title */}
          <div>
            <Label className="block text-sm font-medium mb-2">Title</Label>
            <Input
              name="title"
              placeholder="Course Title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label className="block text-sm font-medium mb-2">
              Description
            </Label>
            <Textarea
              name="description"
              placeholder="Course description"
              value={formData.description}
              onChange={handleInputChange}
              className="min-h-[120px]"
              required
            />
          </div>

          {/* Category, Level, Price */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label className="block text-sm font-medium mb-2">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(v) => handleSelectChange("category", v)}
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
                  <SelectItem value="Data Analytics">Data Analytics</SelectItem>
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
              <Label className="block text-sm font-medium mb-2">Level</Label>
              <Select
                value={formData.level}
                onValueChange={(v) => handleSelectChange("level", v)}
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
              <Label className="block text-sm font-medium mb-2">
                Price (₹)
              </Label>
              <Input
                type="number"
                name="price"
                placeholder="INR"
                value={formData.price}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          {/* Thumbnail */}
          <div>
            <Label className="block text-sm font-medium mb-2">
              Course Thumbnail
            </Label>

            <div className="relative w-52 h-36 border-2 rounded-lg overflow-hidden bg-white">
              {preview ? (
                <img
                  src={preview}
                  alt="thumbnail"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  Upload Thumbnail
                </div>
              )}

              <Label
                htmlFor="thumbnail-upload"
                className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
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

          {/* Save Button */}
          <div className="flex justify-end gap-4 mt-6">
            <Button
              type="button"
              onClick={handlePublish}
              className={`${
                formData.isPublished
                  ? "bg-red-100 hover:bg-red-200 text-red-700"
                  : "bg-emerald-100 hover:bg-emerald-200 text-emerald-700"
              } font-medium`}
            >
              {formData.isPublished ? "Click to Unpublish" : "Click to Publish"}
            </Button>
            <Button
              type="submit"
              className="bg-black text-white hover:bg-gray-800 px-8"
              disabled={loading}
            >
              {loading ? (
                <ClipLoader size={20} color="white" />
              ) : (
                "Create Course"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
