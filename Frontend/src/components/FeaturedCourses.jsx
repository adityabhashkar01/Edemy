import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverURL } from "../App";
import { Spinner } from "@/components/ui/spinner";

const FeaturedCourses = () => {
  const navigate = useNavigate();

  const [featuredCourse, setFeaturedCourse] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCourse = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${serverURL}/api/course/published-courses`
      );
      setFeaturedCourse(response.data.slice(0, 4));
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch published courses", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, []);

  //Calculate the average rating
  const calculateAvgRating = (reviews) => {
    if (!reviews || reviews.length === 0) {
      return 0;
    }

    const total = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  return (
    <section className="py-12 bg-gray-100 dark:bg-zinc-900">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-3">
            Learn from the best
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Discover our top-rated courses across various categories. From
            coding and design to business and wellness, our courses are crafted
            to deliver results.
          </p>
        </div>
        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {loading ? (
            <div className="flex justify-center items-center col-span-4">
              <Spinner className="size-10 text-gray-600" />
            </div>
          ) : (
            featuredCourse?.map((course) => {
              const avgRating = course?.reviews
                ? calculateAvgRating(course?.reviews)
                : 0;
              return (
                <Card
                  key={course._id}
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 cursor-pointer"
                  onClick={() => navigate(`/view-course/${course._id}`)}
                >
                  {/* Image Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-gray-200">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  {/* Card Content */}
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-2 text-gray-900 dark:text-white group-hover:text-indigo-600">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {course.category}
                    </p>

                    {/* Rating Row */}
                    <div className="flex items-center gap-1 mb-2">
                      <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                      <span className="text-gray-600 text-sm">{avgRating}</span>
                    </div>

                    <div className="font-bold text-lg text-gray-900 dark:text-white">
                      ₹{course.price}
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
        {/* Bottom Button */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            size="lg"
            className="px-8 border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => navigate("/all-courses")}
          >
            Show all courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
