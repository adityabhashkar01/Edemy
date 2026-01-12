import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { serverURL } from "../App";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import { setUserData } from "../redux/userSlice";

export default function ViewCourses() {
  const [hoveredRating, setHoveredRating] = useState(0);

  const { courseId } = useParams();
  const { courseData } = useSelector((state) => state.course);
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [creatorData, setCreatorData] = useState(null);
  const [creatorCourses, setCreatorCourses] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const res = await axios.get(
          `${serverURL}/api/course/get-course/${courseId}`,
          { withCredentials: true }
        );
        setCourse(res.data);
      } catch (error) {
        console.error("Failed to fetch course data", error);
      }
    };
    fetchCourseData();
  }, [courseData, courseId]);

  useEffect(() => {
    const handleCreator = async () => {
      if (course?.creator) {
        try {
          const res = await axios.post(
            `${serverURL}/api/course/creator`,
            {
              userId: course?.creator,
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
  }, [course]);

  //check the enrolled status
  useEffect(() => {
    const enrolled = userData?.enrolledCourses?.some((c) => {
      const courseIdValue = c?.course?._id;
      return courseIdValue && courseIdValue.toString() === courseId;
    });

    setIsEnrolled(Boolean(enrolled));
  }, [userData, courseId]);

  // Fetch other courses by the same creator
  useEffect(() => {
    if (creatorData?._id && courseData.length > 0) {
      const filteredCourses = courseData.filter(
        (course) =>
          course.creator === creatorData?._id && course._id !== courseId
      );
      setCreatorCourses(filteredCourses);
    }
  }, [creatorData, courseData]);

  // Handle Enrollment and Payment
  const handleEnroll = async (courseId, userId) => {
    try {
      const orderData = await axios.post(
        `${serverURL}/api/payment/razorpay-order`,
        {
          courseId,
          userId,
        },
        {
          withCredentials: true,
        }
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.data.order.amount,
        currency: "INR",
        name: "Edemy",
        description: "Course Enrollment Payment",
        order_id: orderData.data.order.id,
        handler: async function (response) {
          // Verify payment
          try {
            const verifyPayment = await axios.post(
              `${serverURL}/api/payment/verify-payment`,
              {
                ...response,
                userId,
                courseId,
              },
              {
                withCredentials: true,
              }
            );

            console.log("verifyPayment:", verifyPayment);

            if (verifyPayment.data.success) {
              // Refetch user data after successful enrollment
              try {
                const userResponse = await axios.get(
                  `${serverURL}/api/user/getuser`,
                  { withCredentials: true }
                );
                dispatch(setUserData(userResponse.data.user));
              } catch (err) {
                console.error("Failed to refetch user data:", err);
              }

              toast.success("Payment Successful! You are now enrolled.");
              navigate("/view-course/" + courseId);
              setIsEnrolled(true);
            } else {
              toast.error("Payment verification failed.");
            }
          } catch (err) {
            console.error("Error in payment verification:", err);
            toast.error("Payment verification failed. Please try again.");
          }
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error("Error in handleEnroll:", err);
      toast.error("Failed to initiate enrollment. Please try again.");
    }
  };

  // Submit Review
  const handleReviewSubmit = async () => {
    setLoading(true);

    try {
      const response = await axios.post(
        `${serverURL}/api/review/create-reviews`,
        { rating, comment, courseId },
        { withCredentials: true }
      );

      setLoading(false);
      toast.success("Review Added successfully!");
      console.log(response.data);
      setRating(0);
      setComment("");
    } catch (err) {
      setLoading(false);
      console.error("Error submitting review:", err);
      toast.error(
        err?.response?.data?.message ||
          "Failed to submit review. Please try again."
      );
      setRating(0);
      setComment("");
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

  const avgRating = calculateAvgRating(course?.reviews);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Section 1: Course Overview */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <Button
            variant="context"
            className="flex items-center text-gray-600 hover:text-gray-900 mb-8 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className=" flex justify-center items-center gap-3">
              <i className="fa-solid fa-arrow-left w-4 h-4 "></i>{" "}
              <p className="text-xl pb-0.5 font-medium text-gray-700 ">Back</p>
            </div>
          </Button>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: Course Image */}
            <div className="relative">
              <img src={course?.thumbnail} alt={course?.title} />
            </div>

            {/* Right: Course Details */}
            <div>
              <h1 className="text-4xl font-bold mb-4">{course?.title}</h1>
              <p className="text-gray-600 mb-4">{course?.description}</p>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  <i className="fa-solid fa-star fill-yellow-400 text-yellow-400"></i>
                </div>
                <span className="text-gray-600">
                  {avgRating} ({course?.reviews?.length || 0} reviews)
                </span>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold">₹ {course?.price}</span>
                <span className="text-gray-400 line-through ml-2">
                  ₹ {course?.price + 500}
                </span>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="fa-solid fa-check text-green-500"></i>
                  <span>10+ hours of video content</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="fa-solid fa-check text-green-500"></i>
                  <span>Lifetime access to course materials</span>
                </div>
              </div>

              <Button
                className={`py-6 text-lg ${
                  isEnrolled
                    ? "bg-green-500 text-white hover:bg-green-400 cursor-pointer"
                    : "bg-black hover:bg-gray-800 text-white cursor-pointer"
                }`}
                onClick={() => {
                  if (isEnrolled) {
                    navigate("/view-lectures/" + courseId);
                  } else {
                    handleEnroll(course?._id, userData?._id);
                  }
                }}
              >
                {isEnrolled ? "Watch Now" : "Enroll Now"}
              </Button>

              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
                <ul className="list-disc list-inside text-gray-700">
                  <li>Learn {course?.category} from beginning to advanced</li>
                </ul>
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">
                  Who This Course is For
                </h2>
                <p className="text-gray-700">
                  Beginners, aspiring developers, and professionals looking to
                  upgrade skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Course Curriculum & Review */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Course Curriculum */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">Course Curriculum</h3>
              <p className="text-sm text-gray-500 mb-4">
                {course?.lectures?.length} Lectures
              </p>

              <div className="space-y-3">
                {course?.lectures?.map((lecture, index) => {
                  const isFree = lecture.isPreviewFree;
                  const isSelected = selectedLecture?._id === lecture._id;

                  return (
                    <div
                      key={lecture._id}
                      className={`border-2 rounded-lg p-4 transition
          ${
            isSelected
              ? "border-blue-500 bg-blue-100"
              : isFree
              ? "border-black hover:bg-gray-100 cursor-pointer"
              : "border-gray-300 bg-gray-100 cursor-not-allowed"
          }`}
                      onClick={() => {
                        if (isFree) {
                          setSelectedLecture(lecture);
                        }
                      }}
                    >
                      <div className="flex items-center gap-3">
                        {isFree ? (
                          <i className="fa-solid fa-play w-4 h-4 text-gray-600"></i>
                        ) : (
                          <i className="fa-solid fa-lock w-4 h-4 text-gray-500"></i>
                        )}

                        <span className="text-gray-800 font-medium">
                          {index + 1}. {lecture.lectureTitle}
                        </span>

                        {/* BADGE */}
                        {isFree && (
                          <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                            FREE
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Right: Video Preview */}
          <Card>
            <CardContent className="p-6">
              {selectedLecture?.videoUrl ? (
                <video
                  key={selectedLecture?.videoUrl}
                  src={selectedLecture?.videoUrl}
                  controls
                  className="w-full h-full object-cover bg-black rounded-lg mb-4"
                />
              ) : (
                <div className="bg-black rounded-lg aspect-video flex items-center justify-center mb-4">
                  <p className="text-white text-sm">
                    Select a preview lecture to watch
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Review Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Write a Review</h2>

          <div className="flex gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`cursor-pointer transition text-2xl ${
                  star <= (hoveredRating || rating)
                    ? "fa-solid fa-star text-yellow-400"
                    : "fa-regular fa-star text-gray-400"
                }`}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                onClick={() => setRating(star)}
              ></i>
            ))}
          </div>

          <Textarea
            placeholder="Write your comment here..."
            className="min-h-32 resize-none"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <Button
            className="mt-4 bg-black hover:bg-gray-800 text-white py-3 px-6 cursor-pointer"
            onClick={handleReviewSubmit}
            disabled={loading}
          >
            {loading ? (
              <ClipLoader size={20} color={"#ffffff"} />
            ) : (
              "Submit Review"
            )}
          </Button>
        </div>

        <div className="flex items-start gap-4 mb-8 mt-5 border-t pt-6">
          <div className="w-16 h-16 bg-gray-200 rounded-full border-2 border-gray-300 overflow-hidden shrink-0">
            <img
              src={creatorData?.photoUrl}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => navigate("/profile")}
            />
          </div>
          <div>
            <h3 className="text-xl font-bold">{creatorData?.name}</h3>
            <p className="text-gray-600 text-sm">{creatorData?.descriptions}</p>
            <p className="text-gray-500 text-sm">{creatorData?.email}</p>
          </div>
        </div>
        <h2 className="text-xl font-semibold mb-8">
          Other Published Courses by the Educator
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {creatorCourses?.map((course) => (
            <Card
              key={course._id}
              className="cursor-pointer hover:shadow-lg transition"
              onClick={() => navigate(`/view-course/${course._id}`)}
            >
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover rounded-t-lg"
              />
              <CardContent className="p-4">
                <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{course.category}</p>
                <div className="flex items-center gap-1 mb-2">
                  <i className="fa-solid fa-star text-yellow-400"></i>
                  <span className="text-sm text-gray-600">0</span>
                </div>
                <span className="text-black font-semibold">
                  ₹ {course.price}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
