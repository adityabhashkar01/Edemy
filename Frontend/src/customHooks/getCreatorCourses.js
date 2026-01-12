import React, { use, useEffect } from "react";
import axios from "axios";
import { serverURL } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setCreatorCourseData } from "../redux/courseSlice";
//import toast from "react-hot-toast";

const getCreatorCourses = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchCreatorCourses = async () => {
      try {
        const response = await axios.get(
          `${serverURL}/api/course/creator-courses`,
          { withCredentials: true }
        );
        console.log(response.data);
        dispatch(setCreatorCourseData(response.data));
      } catch (err) {
        console.error(err);
        dispatch(setCreatorCourseData(null));
        //toast.error("Failed to fetch creator courses.");
      }
    };
    fetchCreatorCourses();
  }, [userData]);
};
export default getCreatorCourses;
