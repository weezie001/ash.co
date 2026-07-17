import { NextResponse } from "next/server";
import { createOrder, getOrders, getProduct } from "../../../lib/db";
import { getSession } from "../../../lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name || "").trim().slice(0, 80);
  const phone = String(body.phone || "").trim().slice(0, 24);
  const method = ["pickup", "abuja", "nationwide"].includes(body.method) ? body.method : "pickup";
  const address = String(body.address || "").trim().slice(0, 240);
  const note = String(body.note || "").trim().slice(0, 400);
  const items = Array.isArray(body.items) ? body.items.slice(0, 40) : [];

  if (name.length < 2 || !/^\+?\d[\d\s-]{7,}$/.test(phone) || items.length === 0) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  // Re-price items from the DB — never trust client totals.
  const safeItems = [];
  for (const it of items) {
    const p = getProduct(String(it.id));
    if (!p) continue;
    const qty = Math.min(Math.max(1, Number(it.qty) || 1), 99);
    safeItems.push({ id: p.id, name: p.name, price: p.price, qty });
  }
  if (safeItems.length === 0) return NextResponse.json({ error: "No valid items" }, { status: 400 });

  const total = safeItems.reduce((s, x) => s + x.price * x.qty, 0);
  const order = createOrder({ name, phone, method, address, note, items: safeItems, total });
  return NextResponse.json({ order }, { status: 201 });
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ orders: getOrders() });
}
