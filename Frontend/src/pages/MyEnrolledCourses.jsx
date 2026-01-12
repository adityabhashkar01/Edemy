import React, { use, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import getUser from "@/customHooks/getUser";
import axios from "axios";
import { serverURL } from "../App";
import toast from "react-hot-toast";

const MyEnrolledCourses = () => {
  const { userData } = useSelector((state) => state.user);
  const { courseData } = useSelector((state) => state.course);
  const navigate = useNavigate();

  // Fetch updated user data with latest enrollment progress
  getUser();

  const getLevelColor = (level) => {
    const colors = {
      Beginner: "bg-green-100 text-green-800",
      Intermediate: "bg-blue-100 text-blue-800",
      Advanced: "bg-purple-100 text-purple-800",
    };
    return colors[level] || "bg-gray-100 text-gray-800";
  };

  const handleContinueLearning = (courseId) => {
    navigate(`/view-lectures/${courseId}`);
  };

  const handleCertificateDownload = async (courseId) => {
    try {
      const response = await axios.get(
        `${serverURL}/api/certificate/download-certificate/${courseId}`,
        { withCredentials: true }
      );

      if (response.data.certificateUrl) {
        window.open(response.data.certificateUrl, "_blank");
      }

      toast.success("Certificate downloaded successfully");
    } catch (err) {
      console.error("Error downloading certificate:", err);
      toast.error(
        err?.response?.data?.message || "Failed to download certificate"
      );
    }
  };

  return (
    <div className="container mx-auto px-4 py-7 max-w-7xl">
      <div className="flex items-center gap-3 mb-2">
        <Button
          variant="context"
          className="cursor-pointer"
          onClick={() => navigate("/")}
        >
          <i className="fa-solid fa-arrow-left pt-1 text-xl"></i>
        </Button>

        <h1 className="text-3xl font-bold text-gray-900 ">
          My Enrolled Courses
        </h1>
      </div>
      <p className="text-gray-600 my-4 mx-2">Continue your learning journey</p>

      {userData?.enrolledCourses?.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No courses enrolled yet
            </h3>
            <p className="text-gray-500 mb-4">
              Start learning by enrolling in a course
            </p>
            <Button>Browse Courses</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userData?.enrolledCourses
            ?.filter((enrollment) => enrollment?.course)
            ?.map((enrollment) => (
              <Card
                key={enrollment.course._id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={enrollment.course.thumbnail}
                    alt={enrollment.course.title}
                    className="w-full h-48 object-cover"
                  />
                  <Badge
                    className={`absolute top-3 right-3 ${getLevelColor(
                      enrollment.course.level
                    )}`}
                  >
                    {enrollment.course.level}
                  </Badge>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2 ">
                    <CardTitle className="text-lg line-clamp-2 leading-tight">
                      {enrollment.course.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {enrollment.course.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{enrollment.course.lectures.length} lectures</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-900">
                        {enrollment.progress}%
                      </span>
                    </div>
                    <Progress value={enrollment.progress} className="h-2" />
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        {enrollment.completedLectures.length} of{" "}
                        {enrollment.course.lectures.length} completed
                      </span>
                    </div>
                  </div>

                  {enrollment.lastWatchedLecture && (
                    <div className="pt-3 border-t">
                      <p className="text-xs text-gray-500 mb-1">
                        Last watched:
                      </p>
                      <p className="text-sm font-medium text-gray-900 line-clamp-1">
                        {enrollment.lastWatchedLecture.lectureTitle}
                      </p>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex gap-2 pt-1 border-t">
                  {enrollment.progress === 100 ? (
                    <Button
                      className={`flex-1 ${
                        enrollment?.certificate?.issued
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                      onClick={() =>
                        handleCertificateDownload(enrollment.course._id)
                      }
                    >
                      {enrollment?.certificate?.issued ? (
                        <>
                          <i className="fa-regular fa-file-pdf"></i>
                          View Certificate
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-download"></i>
                          Download Certificate
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      className="flex-1"
                      onClick={() =>
                        handleContinueLearning(enrollment.course._id)
                      }
                    >
                      <i className="fa-solid fa-circle-play"></i>Continue
                      Learning
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
        </div>
      )}
    </div>
  );
};

export default MyEnrolledCourses;
