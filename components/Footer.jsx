import Link from "next/link";
import { waLink } from "../lib/format";

const WA = process.env.NEXT_PUBLIC_WHATSAPP || "2348156008620";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta">
          <span className="eyebrow">One tap away</span>
          <h2 className="display big footer-big" style={{ fontSize: "clamp(2.6rem, 8vw, 6rem)" }}>
            How may we <span className="accent">Ash-ist</span> you?
          </h2>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a className="btn" href={waLink(WA, "Hello ASH.CO! I want to place an order.")} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <a className="btn ghost" href="https://instagram.com/ash.conigeria" target="_blank" rel="noopener noreferrer">
              @ash.conigeria
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col" style={{ maxWidth: 300 }}>
            <img src="/brand/logo.png" alt="ASH.CO — How may we Ash-ist you?" className="footer-logo" style={{ alignSelf: "flex-start", width: "auto" }} />
            <p style={{ color: "var(--muted)", fontSize: 13.5 }}>
              Street fashion & essentials. Wholesale and retail, from Abuja to everywhere.
            </p>
          </div>
          <div className="footer-col">
            <span className="h">Shop</span>
            <Link href="/shop?cat=jerseys">Jerseys</Link>
            <Link href="/shop?cat=footwear">Footwear</Link>
            <Link href="/shop?cat=accessories">Accessories</Link>
            <Link href="/shop?cat=sets">Sets</Link>
            <Link href="/shop?cat=caps">Caps</Link>
          </div>
          <div className="footer-col">
            <span className="h">Store</span>
            <a href="https://www.google.com/maps/search/?api=1&query=POWA+Plaza+Apo+Resettlement+Abuja" target="_blank" rel="noopener noreferrer">
              Shop A30, POWA Plaza
            </a>
            <span style={{ color: "var(--muted)", fontSize: 14 }}>Apo Resettlement, Abuja 90043</span>
            <span style={{ color: "var(--muted)", fontSize: 14 }}>Mon–Sat · 9am–7pm</span>
          </div>
          <div className="footer-col">
            <span className="h">Talk to us</span>
            <a href={waLink(WA, "Hello ASH.CO!")} target="_blank" rel="noopener noreferrer">
              +234 815 600 8620
            </a>
            <a href="https://instagram.com/ash.conigeria" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <Link href="/admin">Store admin</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ASH.CO — Abuja, Nigeria</span>
          <span>
            100% satisfaction guaranteed <span className="accent">●</span> Wholesale & retail
          </span>
        </div>
      </div>
    </footer>
  );
}
