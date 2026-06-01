import { configureStore } from "@reduxjs/toolkit";
import { cartSlice } from "./cartSlice";
import {
  loadCartFromStorage,
  saveCartToStorage,
} from "../utility/localstorage";

const preloadedCartState = loadCartFromStorage();

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
  preloadedState: preloadedCartState ? { cart: preloadedCartState } : undefined,
});

let previousCart = store.getState().cart;

store.subscribe(() => {
  const currentCart = store.getState().cart;

  // Only write to localStorage if cart actually changed
  // This avoids unnecessary writes when other slices update
  if (currentCart !== previousCart) {
    saveCartToStorage(currentCart);
    previousCart = currentCart;
  }
});
