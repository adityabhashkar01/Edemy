import React, { useEffect } from "react";
import axios from "axios";
import { serverURL } from "../App";
import { useDispatch } from "react-redux";
import { setReviewsData } from "../redux/reviewSlice";

const getAllReviews = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(
          `${serverURL}/api/review/get-reviews`,
          { withCredentials: true }
        );

        dispatch(setReviewsData(response.data));
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    fetchReviews();
  }, []);
};

export default getAllReviews;
