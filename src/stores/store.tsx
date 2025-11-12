import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "../services/api/baseApi";
import cartReducer from "../slices/cartSlice";

import favReducer from "../slices/favSlice";
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    fav: favReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
