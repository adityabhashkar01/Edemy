import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverURL } from "../App";
import toast from "react-hot-toast";

const ViewLectures = () => {
  const { courseId } = useParams();
  const { userData } = useSelector((state) => state.user);
  const { courseData } = useSelector((state) => state.course);
  const [creatorData, setCreatorData] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const navigate = useNavigate();

  const [markedLectures, setMarkedLectures] = useState([]);
  const videoRef = useRef(null);

  // Check if user is enrolled in the course
  useEffect(() => {
    if (userData && courseId) {
      const isEnrolled = userData?.enrolledCourses?.some(
        (c) => c.course?._id.toString() === courseId
      );
      if (!isEnrolled) {
        toast.error("You need to enroll in this course first!");
        navigate("/view-course/" + courseId);
      }
    }
  }, [userData, courseId]);

  // Fetch selected course based on courseId
  useEffect(() => {
    const course = courseData?.find((c) => c._id === courseId);
    setSelectedCourse(course);
  }, [courseData, courseId]);

  // Set the first lecture as selected by default
  useEffect(() => {
    if (selectedCourse?.lectures?.length > 0) {
      setSelectedLecture(selectedCourse.lectures[0]);
    }
  }, [selectedCourse]);

  // Fetch the creator data based on selected course
  useEffect(() => {
    const handleCreator = async () => {
      if (selectedCourse?.creator) {
        try {
          const res = await axios.post(
            `${serverURL}/api/course/creator`,
            {
              userId: selectedCourse?.creator,
            },
            {
              withCredentials: true,
            }
          );

          setCreatorData(res.data);
        } catch (error) {
          console.error("Failed to fetch creator data", error);
        }
      }
    };
    handleCreator();
  }, [selectedCourse]);

  // mark lecture as completed
  const markLectureCompleted = async (lectureId) => {
    if (markedLectures.includes(lectureId)) return;

    try {
      const { data } = await axios.post(
        `${serverURL}/api/progress/update-progress`,
        {
          courseId,
          lectureId,
        },
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        setMarkedLectures((prev) => [...prev, lectureId]);
      }
    } catch (error) {
      console.error("Error marking lecture as completed", error);
    }
  };

  // Handle time update to mark lecture as completed
  const handleTimeUpdate = () => {
    if (!videoRef.current || !selectedLecture) return;

    const video = videoRef.current;

    const watched = video.currentTime / video.duration;

    if (watched >= 0.9) {
      markLectureCompleted(selectedLecture._id);
    }
  };

  // Fetch user's progress for the course
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data } = await axios.get(
          `${serverURL}/api/progress/get-progress/${courseId}`,
          {
            withCredentials: true,
          }
        );

        if (data.success) {
          setMarkedLectures(data.completedLectures || []);
        }
      } catch (error) {
        console.error("Error fetching progress", error);
        // Initialize with empty array if user not enrolled or error occurs
        setMarkedLectures([]);
      }
    };

    if (courseId) {
      fetchProgress();
    }
  }, [courseId]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Main Content */}
      <div className="flex-1 p-6 max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <button
              className="p-2 hover:bg-gray-100 rounded-full"
              onClick={() => navigate("/view-course/" + courseId)}
            >
              <i className="fa-solid fa-arrow-left w-4 h-4 mr-2"></i>
            </button>
            <h1 className="text-2xl font-bold">{selectedCourse?.title}</h1>
          </div>
          <div className="flex gap-4 text-sm text-gray-600 ml-14">
            <span>Category : {selectedCourse?.category}</span>
            <span>Level: {selectedCourse?.level}</span>
          </div>
        </div>

        {/* Video Player */}
        <Card className="overflow-hidden w-full mx-2">
          <CardContent className="p-0">
            <div className="bg-black aspect-video">
              {selectedLecture ? (
                <video
                  ref={videoRef}
                  key={selectedLecture?.videoUrl}
                  src={selectedLecture?.videoUrl}
                  onTimeUpdate={handleTimeUpdate}
                  controls
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  Select a lecture to play
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Current Lecture Title */}
        <div className="mt-4">
          <span className="text-lg font-medium ml-4">
            {selectedLecture?.lectureTitle}
          </span>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-140 h-full m-5 bg-white border-2 rounded-2xl border-gray-200 p-6">
        <h2 className="text-xl font-bold mb-6">All Lectures</h2>

        {/* Lecture List */}
        <div className="space-y-2">
          {selectedCourse?.lectures.map((lecture) => (
            <button
              key={lecture._id}
              onClick={() => setSelectedLecture(lecture)}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                selectedLecture === lecture
                  ? "bg-gray-200 border-gray-400"
                  : "bg-white border-gray-200 hover:bg-gray-50"
              }`}
            >
              <span className="font-medium text-gray-700">
                {lecture.lectureTitle}
              </span>

              {markedLectures.includes(lecture._id) ? (
                <i className="fa-solid fa-circle-check text-xl text-green-500"></i>
              ) : (
                <i className="fa-solid fa-circle-play text-xl text-gray-500"></i>
              )}
            </button>
          ))}
        </div>

        {/* Instructor Section */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <h3 className="text-md font-semibold text-black mb-4">Educator</h3>
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 border border-gray-300">
              <AvatarImage src={creatorData?.photoUrl} />
              <AvatarFallback className="bg-gray-700 text-white">
                {creatorData?.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold">{creatorData?.name}</div>
              <div className="text-sm text-gray-500">
                {creatorData?.descriptions}
              </div>
              <div className="text-sm text-gray-500">{creatorData?.email}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewLectures;
