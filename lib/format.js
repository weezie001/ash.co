export function naira(n) {
  return "₦" + Number(n).toLocaleString("en-NG");
}

export function waLink(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
