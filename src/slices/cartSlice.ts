import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  id: number;
  quantity: number;
}

interface CartState {
  value: CartItem[];
}

const initialState: CartState = {
  value: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ✅ Add unique item or increase quantity
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.value.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.value.push(action.payload);
      }
    },

    // ✅ Remove by id
    removeFromCart: (state, action: PayloadAction<{ id: number }>) => {
      state.value = state.value.filter(
        (item) => item.id !== action.payload.id
      );
    },

    // ✅ Increase quantity
    incrementQuantity: (state, action: PayloadAction<{ id: number }>) => {
      const item = state.value.find((i) => i.id === action.payload.id);
      if (item) item.quantity += 1;
    },

    // ✅ Decrease quantity (remove if zero)
    decrementQuantity: (state, action: PayloadAction<{ id: number }>) => {
      const item = state.value.find((i) => i.id === action.payload.id);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.value = state.value.filter((i) => i.id !== action.payload.id);
      }
    },
    changeQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.value.find((i) => i.id === action.payload.id);
      if (item) item.quantity = action.payload.quantity;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  changeQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
