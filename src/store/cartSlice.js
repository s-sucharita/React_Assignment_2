import { createSlice } from '@reduxjs/toolkit';

const CART_KEY = 'app_cart';

const initialState = (() => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
})();

const save = (state) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state));
  } catch {}
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const { productId, name, price, quantity, stock } = action.payload;
      const existing = state.items.find(i => i.productId === productId);
      const newQty = existing ? existing.quantity + quantity : quantity;
      if (newQty > stock) {
        throw new Error('Quantity exceeds available stock');
      }
      if (existing) existing.quantity = newQty;
      else state.items.push({ productId, name, price, quantity });
      save(state);
    },
    updateQuantity(state, action) {
      const { productId, quantity } = action.payload;
      const item = state.items.find(i => i.productId === productId);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(i => i.productId !== productId);
        } else {
          item.quantity = quantity;
        }
      }
      save(state);
    },
    removeItem(state, action) {
      state.items = state.items.filter(i => i.productId !== action.payload.productId);
      save(state);
    },
    clearCart(state) {
      state.items = [];
      save(state);
    }
  }
});

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
