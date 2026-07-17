"use client";
import Link from "next/link";
import { useCart } from "./CartContext";
import PriceTag from "./PriceTag";

const CAT_LABEL = { jerseys: "Jerseys", footwear: "Footwear", accessories: "Accessories", sets: "Sets", caps: "Caps" };

export default function ProductCard({ product }) {
  const { add } = useCart();
  const out = product.stock === "out";
  const [img1, img2] = product.imgs;

  return (
    <article className="card">
      <Link href={`/product/${product.id}`} className="card-media" aria-label={`View ${product.name}`}>
        <img className="primary" src={`/catalog/t/${img1}.webp`} alt={product.name} loading="lazy" width="560" height="700" />
        {img2 && <img className="alt" src={`/catalog/t/${img2}.webp`} alt="" loading="lazy" width="560" height="700" aria-hidden="true" />}
        {out ? (
          <span className="card-label out">SOLD OUT</span>
        ) : product.tag ? (
          <span className="card-label">{product.tag}</span>
        ) : product.stock === "low" ? (
          <span className="card-label">LOW STOCK</span>
        ) : null}
        <span className="card-tagholder">
          <PriceTag price={product.price} />
        </span>
      </Link>
      <div className="card-body">
        <span className="cat">{CAT_LABEL[product.cat] || product.cat}</span>
        <h3>{product.name}</h3>
        <div className="card-actions">
          <button className="btn small" onClick={() => add(product)} disabled={out}>
            {out ? "Sold out" : "Add to cart"}
          </button>
          <Link href={`/product/${product.id}`} className="btn small ghost" aria-label={`Details for ${product.name}`}>
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
