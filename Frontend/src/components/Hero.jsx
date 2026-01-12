import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Card, CardContent } from "@/components/ui/card";
import sketch from "../assets/sktech.svg";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { serverURL } from "../App";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter a search query");
      return;
    }

    try {
      const response = await axios.post(
        `${serverURL}/api/course/search`,
        { query: searchQuery },
        { withCredentials: true }
      );

      setSearchResults(response.data);
      setIsDialogOpen(true);

      if (response.data.length === 0) {
        toast.success("No courses found");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error fetching search results");
    }
  };

  //Calculate the average rating
  const calculateAvgRating = (reviews) => {
    if (!reviews || reviews.length === 0) {
      return 0;
    }

    const total = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  return (
    <div className="bg-gray-100 flex flex-col items-center justify-center w-full md:py-20 py-12 px-7 md:px-0 space-y-6 text-center ">
      {/* Main Heading */}
      <h1 className="md:text-5xl text-3xl relative font-bold text-gray-800 max-w-3xl mx-auto">
        Empower your future with the courses designed to{" "}
        <span className="text-blue-600 relative inline-block">
          fit your choice.
          <img
            src={sketch}
            alt="Decorative"
            className="absolute -bottom-8 left-10 w-full h-8"
          />
        </span>
      </h1>

      {/* Desktop Subheading */}
      <p className="md:block hidden text-gray-500 max-w-2xl mx-auto text-base">
        We bring together world-class instructors, interactive content, and a
        supportive community to help you achieve your personal and professional
        goals.
      </p>

      {/* Mobile Subheading */}
      <p className="md:hidden text-gray-500 max-w-sm mx-auto">
        We bring together world-class instructors to help you achieve your
        professional goals.
      </p>

      {/* Search Bar */}
      <div className="max-w-2xl w-full mx-auto pt-2">
        <div className="flex bg-white rounded-lg shadow-lg">
          <div className="flex-1 relative flex items-center">
            <i className="fa-solid fa-magnifying-glass absolute left-3 text-gray-400 w-5 h-5"></i>
            <Input
              type="text"
              placeholder="Search for courses"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="pl-10 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-12 text-base"
            />
          </div>
          <div className="flex items-center gap-1 pr-1">
            <HoverCard>
              <HoverCardTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/search")}
                >
                  <Sparkles className="h-5 w-5 text-purple-500" />
                </Button>
              </HoverCardTrigger>
              <HoverCardContent className="w-auto">
                <p className="text-sm font-medium">AI-powered search</p>
                <p className="text-xs text-gray-500 mt-1">
                  Get intelligent course recommendations
                </p>
              </HoverCardContent>
            </HoverCard>
            <Button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white h-10 px-6 rounded-md font-medium cursor-pointer"
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Search Results Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-screen overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              Search Results
            </DialogTitle>
            <DialogDescription className="text-sm">
              Found {searchResults.length} course
              {searchResults.length !== 1 ? "s" : ""} for "{searchQuery}"
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
            {searchResults.length > 0 ? (
              searchResults.map((course) => (
                <Card
                  key={course._id}
                  className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden border border-gray-200"
                  onClick={() => {
                    setIsDialogOpen(false);
                    navigate(`/view-course/${course._id}`);
                  }}
                >
                  {/* Course Thumbnail */}
                  <div className="relative w-full h-28 overflow-hidden bg-gray-200">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Course Content */}
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-sm leading-tight mb-1 line-clamp-2 text-gray-900">
                      {course.title}
                    </h3>
                    <p className="text-xs text-gray-500 mb-1">
                      {course.category}
                    </p>

                    <div className="flex items-center gap-1 mb-1">
                      <i className="fa-solid fa-star text-yellow-400 text-xs"></i>
                      <span className="text-gray-600 text-xs">
                        {calculateAvgRating(course.reviews)}
                      </span>
                      <span className="text-gray-400 text-[10px] ml-0.5">
                        ({course.reviews?.length || 0})
                      </span>
                    </div>

                    <div className="font-bold text-sm text-gray-900">
                      ₹{course.price}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-6">
                <p className="text-gray-500 text-sm">
                  No courses found matching your search.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Try Another Search
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
