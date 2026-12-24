import { useState, useEffect } from "react";

// Past bills are saved in this browser only, kept separately for each member.
const ORDERS_KEY = "brewbean_orders";
const GUEST = "guest";
const MAX_ORDERS = 500; // oldest bills are removed after this many

const loadOrders = () => {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || {};
  } catch {
    return {};
  }
};

export default function useOrders(accountId) {
  const [allOrders, setAllOrders] = useState(loadOrders);
  const owner = accountId || GUEST;

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(allOrders));
    } catch {
      // storage blocked
    }
  }, [allOrders]);

  // show orders placed in another tab (for the admin dashboard)
  useEffect(() => {
    const onStorage = (e) => e.key === ORDERS_KEY && setAllOrders(loadOrders());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // newest first
  const addOrder = (order) => {
    setAllOrders((prev) => ({
      ...prev,
      [owner]: [order, ...(prev[owner] || [])].slice(0, MAX_ORDERS),
    }));
  };

  return {
    orders: allOrders[owner] || [],
    allOrders: Object.values(allOrders).flat(), // every customer, for admin
    addOrder,
  };
}
