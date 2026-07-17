export default function PriceTag({ price, kraft = false, className = "" }) {
  return (
    <span className={`price-tag ${kraft ? "kraft" : ""} ${className}`}>
      <span className="naira">₦</span>
      {Number(price).toLocaleString("en-NG")}
    </span>
  );
}
