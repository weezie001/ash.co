"use client";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartContext";
import { naira, waLink } from "../lib/format";

const WA = process.env.NEXT_PUBLIC_WHATSAPP || "2348156008620";

export default function CartDrawer() {
  const { items, setQty, remove, clear, total, open, setOpen, toast } = useCart();
  const [step, setStep] = useState("cart"); // cart | checkout | done
  const [form, setForm] = useState({ name: "", phone: "", method: "pickup", address: "", note: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      panelRef.current?.querySelector("button, a, input")?.focus();
    } else {
      document.body.style.overflow = "";
      if (step !== "done") setStep("cart");
    }
    return () => (document.body.style.overflow = "");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your name so we know who to expect.";
    if (!/^\+?\d[\d\s-]{7,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number, e.g. 0815 600 8620.";
    if (form.method !== "pickup" && form.address.trim().length < 6) e.address = "Add a delivery address or area.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: items.map(({ id, name, price, qty }) => ({ id, name, price, qty })), total }),
      });
      if (!res.ok) throw new Error("failed");
      const data = await res.json();
      setOrder(data.order);
      setStep("done");
      clear();
    } catch {
      setErrors({ submit: "Could not place the order. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  function waText() {
    if (!order) return "";
    const lines = [
      `Hello ASH.CO! I just placed order ${order.code} on the website.`,
      ...order.items.map((i) => `• ${i.qty}x ${i.name} — ${naira(i.price * i.qty)}`),
      `Total: ${naira(order.total)}`,
      `Name: ${order.name}`,
      order.method === "pickup" ? "Pickup at Shop A30, POWA Plaza" : `Delivery: ${order.address}`,
    ];
    return lines.join("\n");
  }

  return (
    <>
      <div className={`drawer-scrim ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`drawer ${open ? "open" : ""}`} ref={panelRef} role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drawer-head">
          <span className="t">
            {step === "cart" && "Your cart"}
            {step === "checkout" && "Checkout"}
            {step === "done" && "Order placed"}
          </span>
          <button className="cart-x" onClick={() => setOpen(false)} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        {step === "cart" && (
          <>
            <div className="drawer-body">
              {items.length === 0 ? (
                <div className="empty-cart">
                  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M6 6h15l-1.5 9h-12z" />
                    <path d="M6 6L5 3H2" />
                    <circle cx="9" cy="20" r="1.6" />
                    <circle cx="17" cy="20" r="1.6" />
                  </svg>
                  <p>Nothing in the cart yet.</p>
                  <p className="mk">How may we Ash-ist you…?</p>
                  <a href="/shop" className="btn small" onClick={() => setOpen(false)}>
                    Shop the drop
                  </a>
                </div>
              ) : (
                items.map((it) => (
                  <div className="cart-row" key={it.id}>
                    <div className="im">
                      <img src={`/catalog/t/${it.img}.webp`} alt="" width="64" height="78" />
                    </div>
                    <div className="inf">
                      <span className="n">{it.name}</span>
                      <span className="p">{naira(it.price)}</span>
                      <div className="qty" aria-label={`Quantity for ${it.name}`}>
                        <button onClick={() => setQty(it.id, it.qty - 1)} aria-label="Decrease quantity">−</button>
                        <span className="q">{it.qty}</span>
                        <button onClick={() => setQty(it.id, it.qty + 1)} aria-label="Increase quantity">+</button>
                      </div>
                    </div>
                    <button className="cart-x" onClick={() => remove(it.id)} aria-label={`Remove ${it.name}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M5 5l14 14M19 5L5 19" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
            {items.length > 0 && (
              <div className="drawer-foot">
                <div className="total-row">
                  <span className="lbl">Total</span>
                  <span className="val">{naira(total)}</span>
                </div>
                <button className="btn wide" onClick={() => setStep("checkout")}>
                  Checkout →
                </button>
                <p className="mono" style={{ fontSize: 11, color: "var(--muted)", textAlign: "center" }}>
                  Pay on pickup or delivery · 100% satisfaction guaranteed
                </p>
              </div>
            )}
          </>
        )}

        {step === "checkout" && (
          <form className="drawer-body form-grid" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="co-name">Your name *</label>
              <input id="co-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required />
              {errors.name && <span className="err" role="alert">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="co-phone">Phone (WhatsApp) *</label>
              <input id="co-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" inputMode="tel" required />
              {errors.phone && <span className="err" role="alert">{errors.phone}</span>}
            </div>
            <div className="field">
              <label htmlFor="co-method">How do you want it?</label>
              <select id="co-method" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
                <option value="pickup">Pickup — Shop A30, POWA Plaza, Apo</option>
                <option value="abuja">Delivery within Abuja</option>
                <option value="nationwide">Nationwide shipping</option>
              </select>
            </div>
            {form.method !== "pickup" && (
              <div className="field">
                <label htmlFor="co-address">Delivery address *</label>
                <textarea id="co-address" rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} autoComplete="street-address" />
                {errors.address && <span className="err" role="alert">{errors.address}</span>}
              </div>
            )}
            <div className="field">
              <label htmlFor="co-note">Note (size, colour…)</label>
              <textarea id="co-note" rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </div>
            <div className="total-row">
              <span className="lbl">Total</span>
              <span className="val">{naira(total)}</span>
            </div>
            {errors.submit && <span className="err" role="alert">{errors.submit}</span>}
            <button className="btn wide" type="submit" disabled={busy}>
              {busy ? "Placing order…" : "Place order"}
            </button>
            <button type="button" className="btn wide ghost small" onClick={() => setStep("cart")}>
              ← Back to cart
            </button>
          </form>
        )}

        {step === "done" && order && (
          <div className="drawer-body">
            <div className="order-done">
              <span className="mk">Ash-isted! 🛒</span>
              <span className="code">{order.code}</span>
              <p style={{ color: "var(--muted)", fontSize: 14.5 }}>
                Your order is in. Send it to us on WhatsApp so we can confirm stock and arrange {order.method === "pickup" ? "pickup" : "delivery"} — it takes one tap.
              </p>
              <a className="btn wide" href={waLink(WA, waText())} target="_blank" rel="noopener noreferrer">
                Send order on WhatsApp
              </a>
              <button
                className="btn wide ghost small"
                onClick={() => {
                  setOpen(false);
                  setStep("cart");
                  setOrder(null);
                }}
              >
                Keep shopping
              </button>
            </div>
          </div>
        )}
      </aside>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast && (
          <>
            <span className="dot" /> {toast}
          </>
        )}
      </div>
    </>
  );
}
