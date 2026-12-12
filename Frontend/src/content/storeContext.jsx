import { createContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import { food_list } from "../assets/frontend_assets/assets";

export const StoreContext = createContext(null);

const url = "http://localhost:5000";
const CART_STORAGE_KEY = "ugrachandi_cart";

const readSavedCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return savedCart && typeof savedCart === "object" ? savedCart : {};
  } catch {
    return {};
  }
};

const parseJwt = (token) => {
  try {
    return JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
  } catch {
    return null;
  }
};

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(readSavedCart);
  const [token, updateToken] = useState(localStorage.getItem("token") || "");
  const [searchQuery, setSearchQuery] = useState("");

  const setToken = (value) => {
    localStorage.setItem("token", value);
    updateToken(value);
  };

  const user = parseJwt(token);
  const isAdmin = user?.role === "admin";

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  useEffect(() => {
    const savedCart = Object.fromEntries(
      Object.entries(cartItems).filter(([, quantity]) => Number(quantity) > 0),
    );
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(savedCart));
  }, [cartItems]);

  // Load cart
  const loadCart = useCallback(async () => {
    if (!token) {
      setCartItems(readSavedCart());
      return;
    }

    try {
      const { data } = await axios.get(`${url}/api/cart`, authConfig);

      const items = {};
      data.cart?.items?.forEach((item) => {
        items[item.productId] = item.quantity;
      });

      setCartItems(items);
    } catch (error) {
      console.error(
        "Failed to load cart:",
        error.response?.data || error.message,
      );
      setCartItems(readSavedCart());
    }
  }, [token]);

  // Add item
  const addToCart = async (itemId) => {
    if (!token) return alert("Please sign in first!");

    setCartItems((prev) => {
      const next = {
        ...prev,
        [itemId]: (prev[itemId] || 0) + 1,
      };
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
      return next;
    });

    try {
      await axios.post(
        `${url}/api/cart/add`,
        { productId: itemId, quantity: 1 },
        authConfig,
      );
    } catch (error) {
      console.error("Add to cart failed:", error);
      loadCart();
    }
  };

  // Remove item
  const removeFromCart = async (itemId) => {
    if (!token) return;

    const quantity = Math.max((cartItems[itemId] || 0) - 1, 0);
    setCartItems((prev) => {
      const next = { ...prev };
      if (quantity === 0) {
        delete next[itemId];
      } else {
        next[itemId] = quantity;
      }
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
      return next;
    });

    try {
      if (quantity <= 0) {
        await axios.delete(`${url}/api/cart/remove/${itemId}`, authConfig);
      } else {
        await axios.put(
          `${url}/api/cart/update`,
          { productId: itemId, quantity },
          authConfig,
        );
      }
    } catch (error) {
      console.error("Remove from cart failed:", error);
      loadCart();
    }
  };

  // Clear cart
  const clearCart = async () => {
    setCartItems({});
    localStorage.removeItem(CART_STORAGE_KEY);

    if (!token) return;

    try {
      await axios.delete(`${url}/api/cart/clear`, authConfig);
    } catch (error) {
      console.error("Clear cart failed:", error);
      loadCart();
    }
  };

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const contextValue = {
    url,
    token,
    setToken,
    user,
    isAdmin,
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    clearCart,
    loadCart,
    searchQuery,
    setSearchQuery,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
