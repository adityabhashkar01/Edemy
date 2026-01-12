import { createSlice } from "@reduxjs/toolkit";

const courseSlice = createSlice({
  name: "course",
  initialState: {
    creatorCourseData: null,
    courseData: null,
    selectedCourse: null,
  },

  reducers: {
    setCreatorCourseData: (state, action) => {
      state.creatorCourseData = action.payload;
    },
    setCourseData: (state, action) => {
      state.courseData = action.payload;
    },
    updateCourseData: (state, action) => {
      const updatedCourse = action.payload;

      const index = state.courseData.findIndex(
        (course) => course._id === updatedCourse._id
      );

      if (index !== -1) {
        state.courseData[index] = updatedCourse;
      }
    },
    removeCourse: (state, action) => {
      const courseId = action.payload;
      state.courseData = state.courseData.filter(
        (course) => course._id !== courseId
      );
    },
    addCourse: (state, action) => {
      const newCourse = action.payload;
      state.courseData.push(newCourse);
    },
    setSelectedCourse: (state, action) => {
      state.selectedCourse = action.payload;
    },
  },
});

export const { setCreatorCourseData } = courseSlice.actions;
export const {
  setCourseData,
  updateCourseData,
  removeCourse,
  addCourse,
  setSelectedCourse,
} = courseSlice.actions;
export default courseSlice.reducer;
