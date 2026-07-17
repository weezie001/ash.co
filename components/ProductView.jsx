"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import PriceTag from "./PriceTag";
import { waLink, naira } from "../lib/format";

const WA = process.env.NEXT_PUBLIC_WHATSAPP || "2348156008620";
const CAT_LABEL = { jerseys: "Jerseys", footwear: "Footwear", accessories: "Accessories", sets: "Sets", caps: "Caps" };

export default function ProductView({ product }) {
  const [active, setActive] = useState(0);
  const { add, setOpen } = useCart();
  const out = product.stock === "out";

  return (
    <div className="wrap" style={{ paddingBottom: 110 }}>
      <div className="pd-grid">
        <div className="pd-gallery">
          <div className="pd-main">
            <img src={`/catalog/${product.imgs[active]}.webp`} alt={`${product.name} — photo ${active + 1} of ${product.imgs.length}`} />
          </div>
          {product.imgs.length > 1 && (
            <div className="pd-thumbs" role="group" aria-label="Product photos">
              {product.imgs.map((img, i) => (
                <button key={img} className={i === active ? "on" : ""} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === active}>
                  <img src={`/catalog/t/${img}.webp`} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pd-info">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/shop">Shop</Link> / <Link href={`/shop?cat=${product.cat}`}>{CAT_LABEL[product.cat] || product.cat}</Link>
          </nav>
          <h1 className="display">{product.name}</h1>
          <div className="pd-price-row">
            <PriceTag price={product.price} />
            {product.tag && <span className="card-label" style={{ position: "static" }}>{product.tag}</span>}
          </div>
          <p className="blurb">{product.blurb}</p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", width: "100%" }}>
            <button
              className="btn"
              style={{ flex: 1, minWidth: 180 }}
              disabled={out}
              onClick={() => {
                add(product);
                setOpen(true);
              }}
            >
              {out ? "Sold out" : "Add to cart"}
            </button>
            <a
              className="btn ghost"
              style={{ flex: 1, minWidth: 180 }}
              href={waLink(WA, `Hello ASH.CO! I want the ${product.name} (${naira(product.price)}). Is it available?`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp
            </a>
          </div>

          <div className="pd-meta">
            <div className="row">
              <span className="k">Availability</span>
              <span style={{ color: out ? "var(--danger)" : product.stock === "low" ? "var(--tag)" : "var(--ok)" }}>
                {out ? "Sold out" : product.stock === "low" ? "Low stock — move fast" : "In stock"}
              </span>
            </div>
            <div className="row">
              <span className="k">Pickup</span>
              <span>Shop A30, POWA Plaza, Apo — free</span>
            </div>
            <div className="row">
              <span className="k">Delivery</span>
              <span>Abuja same-day · Nationwide 2–4 days</span>
            </div>
            <div className="row">
              <span className="k">Wholesale</span>
              <span>Bulk pricing on WhatsApp</span>
            </div>
          </div>

          <p className="marker" style={{ color: "var(--kraft)", fontSize: 17, transform: "rotate(-2deg)" }}>
            100% satisfaction — if you don&apos;t love it, we make it right.
          </p>
        </div>
      </div>
    </div>
  );
}
