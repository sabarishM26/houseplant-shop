import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);

      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.totalQuantity += 1;
      state.totalPrice += action.payload.price;
    },

    increase(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        item.quantity += 1;
        state.totalQuantity += 1;
        state.totalPrice += item.price;
      }
    },

    decrease(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        item.quantity -= 1;
        state.totalQuantity -= 1;
        state.totalPrice -= item.price;

        if (item.quantity === 0) {
          state.items = state.items.filter(i => i.id !== item.id);
        }
      }
    },

    removeFromCart(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.quantity * item.price;
        state.items = state.items.filter(i => i.id !== item.id);
      }
    },
  },
});

export const { addToCart, increase, decrease, removeFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
