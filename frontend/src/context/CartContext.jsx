import { createContext, useContext, useState, useMemo, useEffect } from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "carimakan_cart";

export function CartProvider({ children }) {
  // "Ingatan jangka pendek" milik keranjang belanja, bisa diakses
  // dari komponen mana pun lewat Provider Pattern (Sesi 6).
  // Data juga disimpan ke localStorage supaya tetap ada setelah refresh.
  const [items, setItems] = useState([]);

  // Load cart dari localStorage saat aplikasi dimulai
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (err) {
        console.error("Gagal memuat keranjang dari localStorage:", err);
      }
    }
  }, []);

  // Simpan cart ke localStorage setiap kali ada perubahan
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addToCart(food, quantity = 1) {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image,
          quantity,
        },
      ];
    });
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function updateQuantity(id, quantity) {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook supaya komponen lain tinggal panggil useCart()
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart harus dipakai di dalam <CartProvider>");
  }
  return ctx;
}
