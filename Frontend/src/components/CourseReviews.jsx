import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { serverURL } from "../App";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import moment from "moment";
import { Spinner } from "@/components/ui/spinner";

const CourseReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${serverURL}/api/review/get-reviews`);
        setReviews(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching reviews:", error);
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? "fa-solid fa-star text-yellow-400"
                : "fa-regular fa-star text-gray-400"
            }`}
          ></i>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-linear-to-br from-slate-50 to-slate-100 p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">
          Course Reviews
        </h1>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner
              size="lg"
              text="Loading reviews..."
              textColor="text-slate-600"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, showAll ? reviews.length : 3).map((review) => (
              <Card
                key={review._id}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="border border-gray-500">
                        <AvatarImage
                          src={review.user.photoUrl}
                          alt={review.user.name}
                        />
                        <AvatarFallback>
                          {review.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {review.user.name}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {moment(review.reviewAt).fromNow()}
                        </p>
                      </div>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="mb-3">
                    <h4 className="text-lg font-semibold text-slate-700 mb-1">
                      {review.course?.title || "Course"}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <i className="fa-solid fa-star text-yellow-400"></i>
                      <span className="font-medium">{review.rating}.0 </span>
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed">
                    {review.comment}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {reviews.length > 3 && (
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-2 cursor-pointer border-gray-400"
            >
              {showAll ? "Show Less" : "More Reviews"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseReviews;
