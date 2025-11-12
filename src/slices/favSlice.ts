import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface favItem {
  id: number;
}

export const favSlice = createSlice({
  name: "fav",
  initialState: { value: [] as favItem[] },
  reducers: {
    addToFav: (state, action: PayloadAction<favItem>) => {
      state.value.push(action.payload);
    },
    removeFromFav: (state, action: PayloadAction<favItem>) => {
      state.value = state.value.filter((item) => item.id !== action.payload.id);
    },
  },
});

export const { addToFav, removeFromFav } = favSlice.actions;

export default favSlice.reducer;
