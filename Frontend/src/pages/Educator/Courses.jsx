import React, { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import img from "../../assets/empty.jpg";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setCreatorCourseData } from "../../redux/courseSlice";
import axios from "axios";
import { serverURL } from "../../App";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Courses = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { creatorCourseData } = useSelector((state) => state.course);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(
          `${serverURL}/api/course/creator-courses`,
          { withCredentials: true }
        );
        console.log(response.data);
        dispatch(setCreatorCourseData(response.data));
      } catch (error) {
        console.error(error);
      }
    };

    fetchCourse();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
              <i
                className="fa-solid fa-arrow-left w-6 h-6 pt-1.5 cursor-pointer hover:opacity-70 transition-opacity"
                onClick={() => navigate("/dashboard")}
              ></i>
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">
              All Created Courses
            </h1>
          </div>
          <Button
            onClick={() => navigate("/create-course")}
            className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-md cursor-pointer"
          >
            Create Course
          </Button>
        </div>
      </div>

      {/* Desktop Table View - Hidden on mobile */}
      <div className="max-w-7xl mx-auto p-6 hidden md:block">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 border-b-2 border-gray-200 hover:bg-gray-50">
                <TableHead className="text-gray-700 font-semibold text-base">
                  Course
                </TableHead>
                <TableHead className="text-gray-700 font-semibold text-base">
                  Price
                </TableHead>
                <TableHead className="text-gray-700 font-semibold text-base">
                  Status
                </TableHead>
                <TableHead className="text-gray-700 font-semibold text-base">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {creatorCourseData?.map((course, idx) => (
                <TableRow
                  key={idx}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={course?.thumbnail || img}
                        alt={course.title}
                        className="w-24 h-16 object-cover rounded-md"
                      />
                      <span className="text-gray-700 font-medium">
                        {course?.title}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700 font-medium">
                    {"₹" + course?.price || "N/A"}
                  </TableCell>
                  <TableCell>
                    {course?.isPublished ? (
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-600 px-4 py-1 rounded-md font-normal"
                      >
                        Published
                      </Badge>
                    ) : (
                      <Badge
                        variant="secondary"
                        className="bg-red-100 text-red-700  px-4 py-1 rounded-md font-normal"
                      >
                        Draft
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      onClick={() => navigate(`/edit-course/${course?._id}`)}
                    >
                      <i className="fa-regular fa-pen-to-square h-5 w-5"></i>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Mobile Card View - Hidden on desktop */}
      <div className="md:hidden p-4 space-y-4">
        {creatorCourseData?.map((course, idx) => (
          <Card key={idx} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex gap-3">
                {/* Course Image */}
                <img
                  src={course?.thumbnail}
                  alt={course.title}
                  className="w-20 h-14 object-cover rounded-md shrink-0"
                />

                {/* Course Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 text-md mb-2 line-clamp-2">
                    {course.title}
                  </h3>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-700">
                        {"₹" + course.price || "N/A"}
                      </span>
                      {course?.isPublished ? (
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-600 px-4 py-1 rounded-md font-normal"
                        >
                          Published
                        </Badge>
                      ) : (
                        <Badge
                          variant="secondary"
                          className="bg-red-100 text-red-700  px-4 py-1 rounded-md font-normal"
                        >
                          Draft
                        </Badge>
                      )}
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0"
                      onClick={() => navigate(`/edit-course/${course?._id}`)}
                    >
                      <i className="fa-regular fa-pen-to-square h-5 w-5"></i>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Courses;
