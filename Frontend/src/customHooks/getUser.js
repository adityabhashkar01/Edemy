import React, { useEffect } from "react";
import axios from "axios";
import { serverURL } from "../App";
import { useDispatch } from "react-redux";
import { setUserData, clearUserData } from "../redux/userSlice";

const getUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${serverURL}/api/user/getuser`, {
          withCredentials: true,
        });
        dispatch(setUserData(response.data.user));
      } catch (err) {
        console.error(err);

        dispatch(clearUserData());
      }
    };
    fetchUser();
  }, [dispatch]);
};

export default getUser;
