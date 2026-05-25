import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  addToCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../api/cart";
import { useToast } from "./ToastContext.jsx";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const { notify } = useToast();

  const syncCart = (payload) => {
    setCart({
      items: payload?.items || [],
      totalPrice: payload?.totalPrice || 0,
    });
  };

  const refreshCart = async () => {
    setIsLoading(true);
    const { data, error } = await getCart();
    if (error) {
      notify(error, "error");
    } else {
      syncCart(data.data);
    }
    setIsLoading(false);
  };

  const handleAdd = async (productId, quantity = 1) => {
    const { data, error } = await addToCart(productId, quantity);
    if (error) {
      notify(error, "error");
      return;
    }
    syncCart(data.data);
    notify("Added to cart", "success");
  };

  const handleUpdate = async (productId, quantity) => {
    const { data, error } = await updateCartItem(productId, quantity);
    if (error) {
      notify(error, "error");
      return;
    }
    syncCart(data.data);
  };

  const handleRemove = async (productId) => {
    const { data, error } = await removeCartItem(productId);
    if (error) {
      notify(error, "error");
      return;
    }
    syncCart(data.data);
    notify("Removed from cart", "info");
  };

  useEffect(() => {
    refreshCart();
  }, []);

  const itemCount = useMemo(
    () => cart.items.reduce((sum, item) => sum + item.quantity, 0),
    [cart.items],
  );

  const value = useMemo(
    () => ({
      cart,
      isLoading,
      itemCount,
      refreshCart,
      addItem: handleAdd,
      updateItem: handleUpdate,
      removeItem: handleRemove,
    }),
    [cart, isLoading, itemCount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
