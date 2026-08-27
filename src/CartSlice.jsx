import { createSlice } from '@reduxjs/toolkit';

const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // each item: { name, image, cost, quantity }
  },
  reducers: {
    addItem: (state, action) => {
      const { name, image, cost, category } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);

      if (existingItem) {
        existingItem.quantity = Math.max(1, existingItem.quantity + 1);
        return;
      }

      state.items.push({ name, image, cost, category, quantity: 1 });
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const safeQuantity = Number(quantity);

      if (!Number.isInteger(safeQuantity)) {
        return;
      }

      const itemToUpdate = state.items.find((item) => item.name === name);

      if (!itemToUpdate) {
        return;
      }

      if (safeQuantity <= 0) {
        state.items = state.items.filter((item) => item.name !== name);
        return;
      }

      itemToUpdate.quantity = safeQuantity;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = CartSlice.actions;
export default CartSlice.reducer;
