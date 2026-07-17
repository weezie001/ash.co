import "./globals.css";
import { Big_Shoulders, Archivo, Permanent_Marker, Space_Mono } from "next/font/google";
import { CartProvider } from "../components/CartContext";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";

const display = Big_Shoulders({ weight: ["700", "800", "900"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Archivo({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-body", display: "swap" });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker", display: "swap" });
const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://ashco.ng"),
  title: "ASH.CO — Street Fashion & Essentials, Abuja",
  description:
    "Retro jerseys, grails and everyday essentials from Shop A30, POWA Plaza, Abuja. Wholesale & retail. 100% satisfaction guaranteed. How may we Ash-ist you?",
  keywords: ["streetwear Abuja", "retro jerseys Nigeria", "ASH.CO", "ash.conigeria", "football jerseys Abuja"],
  openGraph: {
    title: "ASH.CO — How may we Ash-ist you?",
    description: "Street fashion & essentials. Retro kits, footwear, accessories. Shop A30, POWA Plaza, Abuja.",
    images: ["/brand/logo.png"],
    type: "website",
  },
  icons: { icon: "/brand/favicon.png" },
};

export const viewport = { themeColor: "#0B0B09", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${marker.variable} ${mono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ashco-theme');document.documentElement.dataset.theme=(t==='light')?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
        <CartProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
