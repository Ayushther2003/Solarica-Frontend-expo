import { createSlice } from "@reduxjs/toolkit";

const quotationSlice = createSlice({
  name: "quotations",
  initialState: {
    list: [],
  },
  reducers: {
    setQuotations: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { setQuotations } = quotationSlice.actions;
export default quotationSlice.reducer;
