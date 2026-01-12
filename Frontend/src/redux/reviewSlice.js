import { createSlice } from "@reduxjs/toolkit";

const reviewSlice = createSlice({
  name: "review",
  initialState: {
    reviewsData: [],
  },
  reducers: {
    setReviewsData: (state, action) => {
      state.reviewsData = action.payload;
    },
  },
});

export const { setReviewsData } = reviewSlice.actions;
export default reviewSlice.reducer;
