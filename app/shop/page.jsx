import Link from "next/link";
import { getProducts } from "../../lib/db";
import ProductCard from "../../components/ProductCard";
import Reveal from "../../components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop the drop — ASH.CO",
  description: "Retro jerseys, footwear, accessories, sets and caps. Real Naira prices, order straight to WhatsApp.",
};

const CATS = [
  ["all", "All"],
  ["jerseys", "Jerseys"],
  ["footwear", "Footwear"],
  ["accessories", "Accessories"],
  ["sets", "Sets"],
  ["caps", "Caps"],
];

export default async function Shop({ searchParams }) {
  const sp = await searchParams;
  const cat = CATS.some(([k]) => k === sp?.cat) ? sp.cat : "all";
  const products = getProducts();
  const shown = cat === "all" ? products : products.filter((p) => p.cat === cat);

  return (
    <>
      <div className="wrap page-head">
        <span className="eyebrow">Everything on the rack</span>
        <h1 className="display">
          Shop the <span className="accent">drop.</span>
        </h1>
      </div>

      <div className="filter-bar">
        <div className="wrap filter-row" role="group" aria-label="Filter by category">
          {CATS.map(([key, label]) => {
            const n = key === "all" ? products.length : products.filter((p) => p.cat === key).length;
            return (
              <Link key={key} href={key === "all" ? "/shop" : `/shop?cat=${key}`} className={`chip ${cat === key ? "on" : ""}`}>
                {label} <span className="n">{n}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: 96 }}>
        {shown.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "48px 0" }}>Nothing in this lane yet — check back after the next drop.</p>
        ) : (
          <div className="grid products">
            {shown.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.05}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
