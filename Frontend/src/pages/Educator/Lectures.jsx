import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { serverURL } from "../../App";
import { useSelector, useDispatch } from "react-redux";
import { setLectureData } from "../../redux/lectureSlice";
import { ClipLoader } from "react-spinners";

export default function Lectures() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const dispatch = useDispatch();

  const { lectureData } = useSelector((state) => state.lecture);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLectures = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${serverURL}/api/lecture/course-lecture/${courseId}`,
          {
            withCredentials: true,
          }
        );
        console.log(response.data);
        setLoading(false);
        dispatch(setLectureData(response.data.lectures));
      } catch (error) {
        setLoading(false);
        console.error("Error fetching lectures:", error);
      }
    };

    fetchLectures();
  }, [courseId]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <i
              className="fa-solid fa-arrow-left w-6 h-6 pt-1.5  cursor-pointer"
              onClick={() => navigate("/edit-course/" + courseId)}
            ></i>
            <h1 className="text-3xl font-bold text-gray-800">
              Course Lectures
            </h1>
          </div>
          <Button
            className="bg-black hover:bg-gray-800 text-white"
            onClick={() => navigate(`/create-lecture/${courseId}`)}
          >
            Add New Lecture
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-lg">
          {lectureData?.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              No lectures yet. Click "Add New Lecture" to create one.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {loading ? (
                <div className="flex justify-center items-center p-12">
                  <ClipLoader size={50} color={"#123abc"} loading={loading} />
                </div>
              ) : (
                lectureData?.map((lecture, index) => (
                  <div
                    key={index}
                    className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center text-gray-600 font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-1">
                          {lecture.lectureTitle}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <i className="fa-solid fa-play h-5 w-5"></i>
                          </span>
                          {lecture.isPreviewFree && (
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                              FREE
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        navigate(`/edit-lecture/${courseId}/${lecture._id}`)
                      }
                      className="hover:bg-gray-200"
                    >
                      <i className="fa-regular fa-pen-to-square w-5 h-5 text-gray-600"></i>
                    </Button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
