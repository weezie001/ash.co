"use client";
import { useEffect, useState } from "react";
import { naira } from "../../lib/format";

const CATS = ["jerseys", "footwear", "accessories", "sets", "caps"];
const EMPTY = { name: "", cat: "jerseys", price: "", tag: "", blurb: "", imgs: [], featured: false, hidden: false, stock: "in" };

export default function AdminDashboard({ user, slugs }) {
  const [tab, setTab] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null); // product object being edited in panel, or null
  const [msg, setMsg] = useState("");

  async function loadAll() {
    const [o, p] = await Promise.all([fetch("/api/orders").then((r) => r.json()), fetch("/api/admin/products").then((r) => r.json())]);
    setOrders(o.orders || []);
    setProducts(p.products || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  function flash(text) {
    setMsg(text);
    setTimeout(() => setMsg(""), 2600);
  }

  async function saveProduct(prod) {
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prod),
    });
    if (res.ok) {
      flash("Saved");
      setEditing(null);
      loadAll();
    } else {
      const d = await res.json().catch(() => ({}));
      flash(d.error || "Save failed");
    }
  }

  async function removeProduct(id) {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    flash("Deleted");
    loadAll();
  }

  async function setStatus(code, status) {
    await fetch(`/api/orders/${encodeURIComponent(code)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadAll();
  }

  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    flash("Uploading…");
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const d = await res.json().catch(() => ({}));
    if (res.ok && d.slug) {
      setEditing((p) => ({ ...p, imgs: [...p.imgs, d.slug] }));
      flash("Image added");
    } else {
      flash(d.error || "Upload failed");
    }
    e.target.value = "";
  }

  const live = orders.filter((o) => o.status !== "cancelled");
  const newOrders = orders.filter((o) => o.status === "new").length;
  const fulfilled = orders.filter((o) => o.status === "fulfilled").length;
  const revenue = live.reduce((s, o) => s + o.total, 0);
  const avgOrder = live.length ? Math.round(revenue / live.length) : 0;
  const productsLive = products.filter((p) => !p.hidden).length;
  const featuredCount = products.filter((p) => p.featured).length;
  const attention = products.filter((p) => p.stock === "out" || p.stock === "low");
  const recentOrders = orders.slice(0, 5);

  // units sold per product across non-cancelled orders → best sellers
  const soldMap = {};
  for (const o of live) for (const it of o.items) soldMap[it.name] = (soldMap[it.name] || 0) + it.qty;
  const bestSellers = Object.entries(soldMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <>
      <div className="admin-head">
        <div>
          <span className="eyebrow">Signed in as {user}</span>
          <h1 className="display">Store admin</h1>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <a className="btn ghost small" href="/" target="_blank" rel="noopener">
            View site
          </a>
          <button
            className="btn ghost small"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              location.reload();
            }}
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button className={`chip ${tab === "dashboard" ? "on" : ""}`} onClick={() => setTab("dashboard")}>
          Dashboard
        </button>
        <button className={`chip ${tab === "orders" ? "on" : ""}`} onClick={() => setTab("orders")}>
          Orders {newOrders > 0 && <span className="n">{newOrders} new</span>}
        </button>
        <button className={`chip ${tab === "products" ? "on" : ""}`} onClick={() => setTab("products")}>
          Products <span className="n">{products.length}</span>
        </button>
      </div>

      {tab === "dashboard" && (
        <div className="dash">
          <div className="dash-cards">
            <div className="dash-card accent-card">
              <span className="dc-label">Revenue booked</span>
              <span className="dc-num">{naira(revenue)}</span>
              <span className="dc-sub">across {live.length} live order{live.length === 1 ? "" : "s"}</span>
            </div>
            <div className="dash-card">
              <span className="dc-label">New orders</span>
              <span className="dc-num">{newOrders}</span>
              <span className="dc-sub">{newOrders > 0 ? "need a reply" : "all caught up"}</span>
            </div>
            <div className="dash-card">
              <span className="dc-label">Fulfilled</span>
              <span className="dc-num">{fulfilled}</span>
              <span className="dc-sub">of {orders.length} total</span>
            </div>
            <div className="dash-card">
              <span className="dc-label">Avg order</span>
              <span className="dc-num">{naira(avgOrder)}</span>
              <span className="dc-sub">basket value</span>
            </div>
            <div className="dash-card">
              <span className="dc-label">Products live</span>
              <span className="dc-num">{productsLive}</span>
              <span className="dc-sub">{featuredCount} featured on home</span>
            </div>
            <div className={`dash-card ${attention.length ? "warn-card" : ""}`}>
              <span className="dc-label">Needs restock</span>
              <span className="dc-num">{attention.length}</span>
              <span className="dc-sub">low or sold out</span>
            </div>
          </div>

          <div className="dash-cols">
            <div className="admin-panel">
              <div className="panel-head">
                <h2 className="display" style={{ fontSize: "1.5rem" }}>Latest orders</h2>
                {orders.length > 0 && (
                  <button className="btn ghost small" onClick={() => setTab("orders")}>
                    View all
                  </button>
                )}
              </div>
              {recentOrders.length === 0 ? (
                <p style={{ color: "var(--muted)", fontSize: 14 }}>No orders yet. When someone checks out, they land here.</p>
              ) : (
                <div className="dash-list">
                  {recentOrders.map((o) => (
                    <div className="dash-order" key={o.code}>
                      <div>
                        <strong>{o.code}</strong>
                        <div className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
                          {o.name} · {o.items.reduce((s, i) => s + i.qty, 0)} item{o.items.reduce((s, i) => s + i.qty, 0) === 1 ? "" : "s"}
                        </div>
                      </div>
                      <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
                        <span className="mono" style={{ fontSize: 13.5 }}>{naira(o.total)}</span>
                        <span className={`status-pill ${o.status}`}>{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="admin-panel">
              <div className="panel-head">
                <h2 className="display" style={{ fontSize: "1.5rem" }}>{attention.length ? "Needs attention" : "Best sellers"}</h2>
              </div>
              {attention.length > 0 ? (
                <div className="dash-list">
                  {attention.map((p) => (
                    <button className="dash-order tappable" key={p.id} onClick={() => { setTab("products"); setEditing({ ...EMPTY, ...p }); }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <img className="thumb" src={`/catalog/t/${p.imgs[0]}.webp`} alt="" />
                        <div style={{ textAlign: "left" }}>
                          <strong>{p.name}</strong>
                          <div className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>{naira(p.price)}</div>
                        </div>
                      </div>
                      <span className={`status-pill ${p.stock === "out" ? "cancelled" : "new"}`}>{p.stock === "out" ? "Sold out" : "Low"}</span>
                    </button>
                  ))}
                </div>
              ) : bestSellers.length > 0 ? (
                <div className="dash-list">
                  {bestSellers.map(([name, qty], i) => (
                    <div className="dash-order" key={name}>
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <span className="rank">{i + 1}</span>
                        <strong>{name}</strong>
                      </div>
                      <span className="mono" style={{ fontSize: 13, color: "var(--tag)" }}>{qty} sold</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--muted)", fontSize: 14 }}>Everything in stock, no sales data yet. Best sellers show up once orders come in.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {msg && (
        <p className="mono" style={{ color: "var(--tag)", fontSize: 13, marginBottom: 14 }} role="status">
          {msg}
        </p>
      )}

      {tab === "orders" && (
        <div className="table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Fulfilment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ color: "var(--muted)", padding: 28 }}>
                    No orders yet. When someone checks out on the site, it lands here.
                  </td>
                </tr>
              )}
              {orders.map((o) => (
                <tr key={o.code}>
                  <td>
                    <strong>{o.code}</strong>
                    <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                      {new Date(o.createdAt).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}
                    </div>
                  </td>
                  <td>
                    {o.name}
                    <div>
                      <a className="mono" style={{ fontSize: 12, color: "var(--tag)" }} href={`https://wa.me/${o.phone.replace(/\D/g, "").replace(/^0/, "234")}`} target="_blank" rel="noopener noreferrer">
                        {o.phone}
                      </a>
                    </div>
                  </td>
                  <td>
                    <div className="order-items">
                      {o.items.map((i) => (
                        <div key={i.id}>
                          {i.qty}× {i.name}
                        </div>
                      ))}
                      {o.note && <div style={{ color: "var(--kraft)" }}>“{o.note}”</div>}
                    </div>
                  </td>
                  <td className="mono">{naira(o.total)}</td>
                  <td style={{ fontSize: 13, color: "var(--muted)" }}>
                    {o.method === "pickup" ? "Pickup" : o.method === "abuja" ? "Abuja delivery" : "Nationwide"}
                    {o.address && <div style={{ fontSize: 12 }}>{o.address}</div>}
                  </td>
                  <td>
                    <select value={o.status} onChange={(e) => setStatus(o.code, e.target.value)} aria-label={`Status for ${o.code}`}>
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="fulfilled">Fulfilled</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "products" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <button className="btn small" onClick={() => setEditing({ ...EMPTY })}>
              + New product
            </button>
          </div>

          {editing && (
            <div className="admin-panel">
              <h2 className="display" style={{ fontSize: "1.6rem" }}>
                {editing.id ? `Edit — ${editing.name}` : "New product"}
              </h2>
              <div className="panel-grid">
                <div className="field">
                  <label>Name</label>
                  <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
                </div>
                <div className="field">
                  <label>Price (₦)</label>
                  <input type="number" min="0" value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} />
                </div>
                <div className="field">
                  <label>Category</label>
                  <select value={editing.cat} onChange={(e) => setEditing({ ...editing, cat: e.target.value })}>
                    {CATS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Label (e.g. RETRO KIT)</label>
                  <input value={editing.tag} onChange={(e) => setEditing({ ...editing, tag: e.target.value })} />
                </div>
              </div>
              <div className="field">
                <label>One-line description</label>
                <input value={editing.blurb} onChange={(e) => setEditing({ ...editing, blurb: e.target.value })} maxLength={160} />
              </div>
              <div className="field">
                <label>
                  Photos — tap to select in order ({editing.imgs.length} chosen) · or{" "}
                  <label style={{ color: "var(--tag)", cursor: "pointer", textTransform: "none", letterSpacing: 0 }}>
                    upload new
                    <input type="file" accept="image/*" onChange={upload} style={{ display: "none" }} />
                  </label>
                </label>
                <div className="img-picker">
                  {slugs.map((s) => {
                    const idx = editing.imgs.indexOf(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        className={idx >= 0 ? "on" : ""}
                        onClick={() =>
                          setEditing((p) => ({
                            ...p,
                            imgs: idx >= 0 ? p.imgs.filter((x) => x !== s) : [...p.imgs, s],
                          }))
                        }
                        aria-pressed={idx >= 0}
                        aria-label={`Image ${s}`}
                      >
                        {idx >= 0 && <span className="ord">{idx + 1}</span>}
                        <img src={`/catalog/t/${s}.webp`} alt="" loading="lazy" />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                <label className="mono" style={{ fontSize: 12, display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Featured on homepage
                </label>
                <label className="mono" style={{ fontSize: 12, display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={editing.hidden} onChange={(e) => setEditing({ ...editing, hidden: e.target.checked })} /> Hidden from store
                </label>
                <select value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: e.target.value })} aria-label="Stock level">
                  <option value="in">In stock</option>
                  <option value="low">Low stock</option>
                  <option value="out">Sold out</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn small" onClick={() => saveProduct({ ...editing, price: Number(editing.price) })}>
                  Save product
                </button>
                <button className="btn ghost small" onClick={() => setEditing(null)}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="table-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Flags</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} style={p.hidden ? { opacity: 0.45 } : undefined}>
                    <td>
                      <img className="thumb" src={`/catalog/t/${p.imgs[0]}.webp`} alt="" />
                    </td>
                    <td>
                      <strong>{p.name}</strong>
                      <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                        {p.cat} · {p.imgs.length} photos {p.tag && `· ${p.tag}`}
                      </div>
                    </td>
                    <td className="mono">{naira(p.price)}</td>
                    <td>
                      <select value={p.stock} onChange={(e) => saveProduct({ ...p, stock: e.target.value })} aria-label={`Stock for ${p.name}`}>
                        <option value="in">In</option>
                        <option value="low">Low</option>
                        <option value="out">Out</option>
                      </select>
                    </td>
                    <td className="mono" style={{ fontSize: 11.5 }}>
                      {p.featured ? "★ featured " : ""}
                      {p.hidden ? "hidden" : ""}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="btn ghost small" onClick={() => setEditing({ ...EMPTY, ...p })}>
                          Edit
                        </button>
                        <button className="btn ghost small" style={{ borderColor: "var(--danger)", color: "var(--danger)" }} onClick={() => removeProduct(p.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
