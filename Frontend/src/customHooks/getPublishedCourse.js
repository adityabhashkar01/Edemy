import React, { useEffect } from "react";
import axios from "axios";
import { serverURL } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setCourseData } from "../redux/courseSlice";

const getPublishedCourse = () => {
  const dispatch = useDispatch();
  const { creatorCourseData } = useSelector((state) => state.course);

  useEffect(() => {
    const fetchPublishedCourses = async () => {
      try {
        const response = await axios.get(
          `${serverURL}/api/course/published-courses`,
          { withCredentials: true }
        );
        dispatch(setCourseData(response.data));
        console.log(response.data);
      } catch (err) {
        console.error(err);
        dispatch(setCourseData(null));
      }
    };
    fetchPublishedCourses();
  }, [dispatch, creatorCourseData]);
};

export default getPublishedCourse;
