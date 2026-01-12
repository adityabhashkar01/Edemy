import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { Coursecategories, Courselevels } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";

export default function AllCourses() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 6;

  const { courseData } = useSelector((state) => state.course);
  const navigate = useNavigate();

  //Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategories, selectedLevels]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Handle category checkbox change
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Handle level checkbox change
  const handleLevelChange = (level) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
  };

  // Filter courses based on selected categories and levels
  const filteredCourses = courseData?.filter((course) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(course.category);
    const levelMatch =
      selectedLevels.length === 0 || selectedLevels.includes(course.level);
    return categoryMatch && levelMatch;
  });

  //Paginate filtered courses
  const totalPages = Math.ceil(filteredCourses?.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const paginatedCourses = filteredCourses?.slice(
    startIndex,
    startIndex + coursesPerPage
  );

  const FilterSidebar = () => (
    <Card className="lg:sticky lg:top-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">Filters</CardTitle>
            <CardDescription>Refine your search</CardDescription>
          </div>
          {/* Close button for mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setShowFilters(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </Button>
        </div>
      </CardHeader>
      <Button
        variant="outline"
        className="w-24 mx-20 border-2 border-gray-500"
        onClick={() => navigate("/search")}
      >
        <i className="fa-brands fa-searchengin"></i> AI Search
      </Button>
      <CardContent className="space-y-6">
        {/* Category Filter */}
        <div>
          <h3 className="font-semibold text-sm mb-3">Category</h3>
          <div className="space-y-4 ">
            {Coursecategories.map((category, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => handleCategoryChange(category)}
                />
                <Label
                  htmlFor={category}
                  className="text-sm font-normal cursor-pointer"
                >
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Level Filter */}
        <div>
          <h3 className="font-semibold text-sm mb-3">Level</h3>
          <div className="space-y-4">
            {Courselevels.map((level, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <Checkbox
                  id={level}
                  checked={selectedLevels.includes(level)}
                  onCheckedChange={() => handleLevelChange(level)}
                />
                <Label
                  htmlFor={level}
                  className="text-sm font-normal cursor-pointer"
                >
                  {level}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={clearFilters}
          className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Clear all filters
        </button>
      </CardContent>
    </Card>
  );

  //Calculate the average rating
  const calculateAvgRating = (reviews) => {
    if (!reviews || reviews.length === 0) {
      return 0;
    }

    const total = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-6 flex flex-col">
        <div className="max-w-7xl mx-auto w-full ">
          <div className="flex items-center gap-3 mb-5">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100">
              <i
                className="fa-solid fa-arrow-left w-6 h-6 pt-1.5 cursor-pointer "
                onClick={() => navigate("/")}
              ></i>
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">
              All Created Courses
            </h1>
          </div>

          {/* Filter Button for Mobile */}
          <div className="lg:hidden mb-4">
            <Button
              onClick={() => setShowFilters(true)}
              className="w-full sm:w-auto"
              variant="outline"
            >
              <i className="fa-solid fa-filter mr-2"></i>
              Show Filters
              {(selectedCategories.length > 0 || selectedLevels.length > 0) && (
                <span className="ml-2 bg-blue-600 text-white rounded-full px-2 py-0.5 text-xs">
                  {selectedCategories.length + selectedLevels.length}
                </span>
              )}
            </Button>
          </div>

          <div className="flex gap-6">
            {/* Filter Sidebar - Desktop */}
            <aside className="hidden lg:block w-64 shrink-0">
              <FilterSidebar />
            </aside>

            {/* Filter Sidebar - Mobile (Overlay) */}
            {showFilters && (
              <div
                className="lg:hidden fixed inset-0 z-50 bg-black/50"
                onClick={() => setShowFilters(false)}
              >
                <div
                  className="absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FilterSidebar />
                </div>
              </div>
            )}

            {/* Course Grid */}
            <main className="flex-1 min-h-[70vh]">
              <div className="mb-4 text-sm text-gray-600">
                Showing {paginatedCourses?.length} of {filteredCourses?.length}
                courses
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedCourses?.map((course, idx) => (
                  <Card
                    key={idx}
                    className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden border-2 border-gray-200"
                    onClick={() => navigate(`/view-course/${course._id}`)}
                  >
                    {/* Course Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden bg-gray-200">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      <p className="text-sm font-medium">{course.level}</p>
                    </div>

                    {/* Course Content */}
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-2 text-gray-900 dark:text-white group-hover:text-indigo-600">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        {course.category}
                      </p>

                      <div className="flex items-center gap-1 mb-2">
                        <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                        <span className="text-gray-600 text-sm">
                          {calculateAvgRating(course.reviews)}
                        </span>
                      </div>

                      <div className="font-bold text-lg text-gray-900 dark:text-white">
                        ₹{course.price}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex justify-center">
                  <Pagination>
                    <PaginationContent>
                      {/* Previous */}
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() =>
                            setCurrentPage((prev) => Math.max(prev - 1, 1))
                          }
                          disabled={currentPage === 1}
                        />
                      </PaginationItem>

                      {/* Page Numbers */}
                      {[...Array(totalPages)].map((_, i) => (
                        <PaginationItem key={i}>
                          <PaginationLink
                            isActive={currentPage === i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}

                      {/* Next */}
                      <PaginationItem>
                        <PaginationNext
                          onClick={() =>
                            setCurrentPage((prev) =>
                              Math.min(prev + 1, totalPages)
                            )
                          }
                          disabled={currentPage === totalPages}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}

              {/*Empty State*/}
              {filteredCourses?.length === 0 && (
                <div className="flex items-center justify-center min-h-[80vh]">
                  <div className="text-center">
                    <p className="text-gray-500 text-lg">
                      No courses found matching your filters.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
