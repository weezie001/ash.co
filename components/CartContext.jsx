"use client";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const Ctx = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const loaded = useRef(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ashco_cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (loaded.current) localStorage.setItem("ashco_cart", JSON.stringify(items));
  }, [items]);

  function add(product) {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === product.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + 1 };
        return next;
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, img: product.imgs[0], qty: 1 }];
    });
    showToast(`${product.name} added to cart`);
  }

  function setQty(id, qty) {
    setItems((prev) => (qty <= 0 ? prev.filter((x) => x.id !== id) : prev.map((x) => (x.id === id ? { ...x, qty } : x))));
  }

  function remove(id) {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  function clear() {
    setItems([]);
  }

  function showToast(msg) {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }

  const count = useMemo(() => items.reduce((s, x) => s + x.qty, 0), [items]);
  const total = useMemo(() => items.reduce((s, x) => s + x.qty * x.price, 0), [items]);

  return (
    <Ctx.Provider value={{ items, add, setQty, remove, clear, count, total, open, setOpen, toast, showToast }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  return useContext(Ctx);
}
