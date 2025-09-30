import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./store";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.value += 1;
    },
    decrement(state) {
      if (state.value === 0) {
        return;
      }
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
//selector
export const selectCount = (state: RootState) => state.counter.value;
