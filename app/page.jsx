import Link from "next/link";
import { getProducts } from "../lib/db";

export const dynamic = "force-dynamic";
import { waLink } from "../lib/format";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";

const WA = process.env.NEXT_PUBLIC_WHATSAPP || "2348156008620";

const TICKER = ["Street fashion", "Essentials", "Wholesale & retail", "Retro kits", "Abuja to everywhere", "100% satisfaction"];

const CATS = [
  { key: "jerseys", label: "Jerseys", img: "c76", note: "retro & concept kits" },
  { key: "footwear", label: "Footwear", img: "a1", note: "grails & clean kicks" },
  { key: "accessories", label: "Accessories", img: "c50", note: "chains & frames" },
  { key: "sets", label: "Sets", img: "c35", note: "whole fit, one price" },
  { key: "caps", label: "Caps", img: "x4", note: "top it off" },
];

const LOOKBOOK = [
  { img: "b33", note: "golden hour, whole fit from A30" },
  { img: "b3", note: "after dark" },
  { img: "x3", note: "retro never dies" },
  { img: "c43", note: "" },
  { img: "b32", note: "" }, // tagline flat-lay — kept dead centre
  { img: "a15", note: "match-day ready" },
  { img: "b7", note: "" },
  { img: "b2", note: "old money stripes" },
  { img: "b5", note: "" }, // interim stand-in for the Dior veranda shot — swap once the file is in the folder
];

const FAMILY = ["b5", "b9", "b10", "b11", "b13", "b15", "b16", "b17", "b18", "b20", "b21", "b22"];

function Vinyl() {
  return (
    <svg className="vinyl-badge" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="58" fill="#111009" stroke="#2a2823" strokeWidth="1" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#232019" strokeWidth="1" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#232019" strokeWidth="1" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="#232019" strokeWidth="1" />
      <circle cx="60" cy="60" r="21" fill="#F7931E" />
      <text x="60" y="57" textAnchor="middle" fontFamily="var(--font-d)" fontWeight="900" fontSize="11" fill="#0B0B09">
        ASH.CO
      </text>
      <text x="60" y="69" textAnchor="middle" fontFamily="var(--font-m)" fontSize="5.5" fill="#0B0B09" letterSpacing="1">
        SHOP A30 · ABUJA
      </text>
      <circle cx="60" cy="60" r="2.6" fill="#0B0B09" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M6 18L18 6M9 6h9v9" />
    </svg>
  );
}

export default function Home() {
  const products = getProducts();
  const featured = products.filter((p) => p.featured && p.stock !== "out").slice(0, 8);
  const counts = Object.fromEntries(CATS.map((c) => [c.key, products.filter((p) => p.cat === c.key).length]));

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <video autoPlay muted loop playsInline preload="metadata" poster="/catalog/b19.webp" aria-hidden="true" suppressHydrationWarning>
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="eyebrow">Shop A30 · POWA Plaza · Abuja</span>
          </div>
          <h1 className="display">
            <span className="line">Retro</span>
            <span className="line indent">
              never <span className="accent">dies.</span>
            </span>
          </h1>
          <p style={{ maxWidth: "46ch", fontSize: "clamp(15px, 1.8vw, 17.5px)", color: "rgba(240,234,224,.88)" }}>
            Grail jerseys, clean kicks and everyday essentials — hand-picked in Abuja, delivered nationwide.
          </p>
          <p className="marker hero-tag">How may we Ash-ist you…?</p>
          <div className="hero-cta">
            <Link href="/shop" className="btn">
              Shop the drop →
            </Link>
            <a className="btn ghost" href={waLink(WA, "Hello ASH.CO! I want to place an order.")} target="_blank" rel="noopener noreferrer">
              Order on WhatsApp
            </a>
          </div>
          <div className="hero-trust">
            <span className="trust-item">
              <Check /> 100% satisfaction guaranteed
            </span>
            <span className="trust-item">
              <Check /> Wholesale & retail
            </span>
            <span className="trust-item">
              <Check /> Nationwide delivery
            </span>
            <span className="trust-item">
              <Check /> 1,700+ street family
            </span>
          </div>
        </div>
        <span className="scroll-cue">Scroll</span>
      </section>

      {/* ============ TICKER ============ */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span className="ticker-chunk" key={k}>
              {TICKER.map((t, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 28 }}>
                  {t} <span className="dot">●</span>
                </span>
              ))}
              <span className="mk">How may we Ash-ist you…?</span>
              <span className="dot">●</span>
            </span>
          ))}
        </div>
      </div>

      {/* ============ THE DROP ============ */}
      <section className="section" id="drop">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Fresh off the rack</span>
            <div className="head-row">
              <h2 className="display">
                The <span className="accent">drop.</span>
              </h2>
              <Link href="/shop" className="btn ghost small">
                See everything ({products.length})
              </Link>
            </div>
          </Reveal>
          <div className="rail">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Find your lane</span>
            <h2 className="display">Shop by category</h2>
          </Reveal>
          <div className="cats">
            {CATS.map((c, i) => (
              <Reveal
                key={c.key}
                as={Link}
                href={`/shop?cat=${c.key}`}
                className="cat-tile"
                delay={i * 0.08}
                from={i % 2 === 0 ? "left" : "right"}
              >
                <img src={`/catalog/${c.img}.webp`} alt="" loading="lazy" />
                <span className="cat-tile-body">
                  <span>
                    <span className="n">{counts[c.key]} pieces · {c.note}</span>
                    <span className="t" style={{ display: "block" }}>{c.label}</span>
                  </span>
                  <Arrow />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LOOKBOOK ============ */}
      <section className="section" id="lookbook" style={{ background: "var(--vinyl)", borderBlock: "1px solid var(--line-soft)" }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Worn, not staged</span>
            <div className="head-row">
              <h2 className="display">
                Look<span className="accent">book.</span>
              </h2>
              <p className="sub">Real pieces, real people, real Abuja light. Everything you see hangs in Shop A30 or ships nationwide.</p>
            </div>
          </Reveal>
          <div className="lookbook">
            {LOOKBOOK.map((l, i) => (
              <Reveal key={l.img} delay={(i % 3) * 0.08} from={i % 2 === 0 ? "left" : "right"} className="look">
                <img src={`/catalog/${l.img}.webp`} alt={l.note || "ASH.CO lookbook photo"} loading="lazy" />
                {l.note && <span className="note">{l.note}</span>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className="section" id="story">
        <div className="wrap">
          <div className="story-grid">
            <Reveal from="left" className="story-copy">
              <span className="eyebrow">From Shop A30</span>
              <h2 className="display">
                Vinyl on the walls,
                <br />
                <span className="accent">grails</span> on the racks.
              </h2>
              <p>
                Walk into <strong>POWA Plaza, Apo</strong> and you&apos;ll find us where the records hang: a small shop with a serious
                obsession for <strong>retro kits, clean footwear and pieces that last</strong>. Every item is hand-picked, priced on a
                kraft tag, and backed by a simple promise — if you don&apos;t love it, we make it right.
              </p>
              <p>
                Buying for yourself? Retail. Buying for your own hustle? <strong>Wholesale prices from the same rack.</strong> Either
                way, you get Ash-isted.
              </p>
              <div className="stat-row">
                <div className="stat">
                  <div className="num">200+</div>
                  <div className="lbl">Drops posted</div>
                </div>
                <div className="stat">
                  <div className="num">1.7K</div>
                  <div className="lbl">Street family</div>
                </div>
                <div className="stat">
                  <div className="num">100%</div>
                  <div className="lbl">Satisfaction</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 8 }}>
                <a className="btn" href="https://instagram.com/ash.conigeria" target="_blank" rel="noopener noreferrer">
                  Follow the plug
                </a>
                <Link href="/#visit" className="btn ghost">
                  Visit the shop
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.15} from="right" className="story-media" style={{ position: "relative" }}>
              <Vinyl />
              <div className="ph tall">
                <img src="/catalog/b6.webp" alt="Inside the ASH.CO store — racks of jerseys and streetwear" loading="lazy" />
              </div>
              <div className="ph">
                <img src="/catalog/b30.webp" alt="ASH.CO kraft paper shopping bag with handwritten thank-you note" loading="lazy" />
              </div>
              <div className="ph">
                <img src="/catalog/b12.webp" alt="Customers browsing the boutique" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ FAMILY ============ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ marginBottom: 28 }}>
          <Reveal className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">The Ash family</span>
            <div className="head-row">
              <h2 className="display">
                Everybody gets <span className="accent">Ash-isted.</span>
              </h2>
              <p className="sub">Customers, regulars and the day-one crew — shot in-store at POWA Plaza.</p>
            </div>
          </Reveal>
        </div>
        <div className="fam-strip">
          <div className="fam-track">
            {[...FAMILY, ...FAMILY].map((img, i) => (
              <div className="ph" key={i} aria-hidden={i >= FAMILY.length}>
                <img src={`/catalog/t/${img}.webp`} alt={i < FAMILY.length ? "ASH.CO customer at the store" : ""} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VISIT ============ */}
      <section className="section" id="visit" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Pull up</span>
            <h2 className="display">
              Visit the <span className="accent">shop.</span>
            </h2>
          </Reveal>
          <div className="visit-grid">
            <Reveal from="left" className="visit-card">
              <p className="addr">
                Shop A30, POWA Plaza,
                <br />
                Apo Resettlement — beside the police station, opposite the fish market.
              </p>
              <span className="visit-line">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 21s7-5.1 7-11a7 7 0 10-14 0c0 5.9 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>
                Abuja, Nigeria 90043
              </span>
              <span className="visit-line">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" />
                </svg>
                Mon–Sat · 9am–7pm
              </span>
              <span className="visit-line">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 01-2.2 2A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.5 2.1L8 9.9a16 16 0 006.1 6.1l1.2-1.2a2 2 0 012.1-.5c.9.3 1.9.6 2.9.7a2 2 0 011.7 2z" />
                </svg>
                +234 815 600 8620
              </span>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: "auto" }}>
                <a
                  className="btn"
                  href="https://www.google.com/maps/search/?api=1&query=POWA+Plaza+Apo+Resettlement+Abuja"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
                <a className="btn ghost" href={waLink(WA, "Hello ASH.CO! I'm coming to the shop — is my size available?")} target="_blank" rel="noopener noreferrer">
                  Ask before you come
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.12} from="right" className="visit-media">
              <img src="/catalog/b8.webp" alt="ASH.CO boutique display at POWA Plaza" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
