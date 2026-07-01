import { createContext, useContext, useState, useEffect } from "react";

const OrderContext = createContext(null);

const ORDERS_STORAGE_KEY = "carimakan_orders";

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  // Load orders dari localStorage saat aplikasi dimulai
  useEffect(() => {
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (err) {
        console.error("Gagal memuat orders dari localStorage:", err);
      }
    }
  }, []);

  // Simpan orders ke localStorage setiap kali ada perubahan
  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  function addOrder(orderData) {
    const newOrder = {
      id: orderData.id,
      userId: orderData.userId,
      items: orderData.items,
      totalPrice: orderData.totalPrice,
      paymentMethod: orderData.paymentMethod,
      status: orderData.status,
      timestamp: orderData.timestamp,
      rating: null, // Akan diisi saat user memberikan rating
    };
    setOrders((prev) => [newOrder, ...prev]); // Newest first
    return newOrder;
  }

  function updateOrderRating(orderId, rating, review = "") {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, rating: { stars: rating, review, ratedAt: new Date().toISOString() } }
          : order
      )
    );
  }

  function getUserOrders(userId) {
    return orders.filter((order) => order.userId === userId);
  }

  function getOrderById(orderId) {
    return orders.find((order) => order.id === orderId);
  }

  const value = {
    orders,
    addOrder,
    updateOrderRating,
    getUserOrders,
    getOrderById,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder harus dipakai di dalam <OrderProvider>");
  }
  return ctx;
}
