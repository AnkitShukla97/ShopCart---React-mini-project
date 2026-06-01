export const saveCartToStorage = (cartState) => {
  try {
    const serialized = JSON.stringify(cartState);
    localStorage.setItem("shopcart_cart", serialized);
  } catch (err) {
    console.warn("Could not save cart to localStorage:", err);
  }
};

export const loadCartFromStorage = () => {
  try {
    const serialized = localStorage.getItem("shopcart_cart");
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (err) {
    console.warn("Could not load cart from localStorage:", err);
    return undefined;
  }
};
