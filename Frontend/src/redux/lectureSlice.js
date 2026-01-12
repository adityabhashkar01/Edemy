import { createSlice } from "@reduxjs/toolkit";

const lectureSlice = createSlice({
  name: "lecture",
  initialState: {
    lectureData: [],
  },
  reducers: {
    setLectureData: (state, action) => {
      state.lectureData = action.payload;
    },
    updateLecture: (state, action) => {
      const updatedLecture = action.payload;

      const index = state.lectureData.findIndex(
        (lec) => lec._id === updatedLecture._id
      );

      if (index !== -1) {
        state.lectureData[index] = updatedLecture;
      }
    },

    removeLecture: (state, action) => {
      const lectureId = action.payload;
      state.lectureData = state.lectureData.filter(
        (lec) => lec._id !== lectureId
      );
    },

    addLecture: (state, action) => {
      state.lectureData.push(action.payload);
    },
  },
});

export const { setLectureData, updateLecture, removeLecture, addLecture } =
  lectureSlice.actions;
export default lectureSlice.reducer;
