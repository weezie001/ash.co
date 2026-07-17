import { NextResponse } from "next/server";
import { getProducts, upsertProduct, deleteProduct } from "../../../../lib/db";
import { getSession } from "../../../../lib/auth";

export const dynamic = "force-dynamic";

const CATS = ["jerseys", "footwear", "accessories", "sets", "caps"];

async function guard() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  return NextResponse.json({ products: getProducts({ includeHidden: true }) });
}

export async function POST(req) {
  const denied = await guard();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const product = {
    id: body.id ? String(body.id) : undefined,
    name: String(body.name || "").trim().slice(0, 90),
    cat: CATS.includes(body.cat) ? body.cat : "jerseys",
    price: Math.max(0, Math.round(Number(body.price) || 0)),
    imgs: Array.isArray(body.imgs) ? body.imgs.map(String).slice(0, 12) : [],
    featured: Boolean(body.featured),
    hidden: Boolean(body.hidden),
    stock: ["in", "low", "out"].includes(body.stock) ? body.stock : "in",
    tag: String(body.tag || "").trim().slice(0, 18).toUpperCase(),
    blurb: String(body.blurb || "").trim().slice(0, 160),
  };
  if (!product.name || product.imgs.length === 0 || !product.price) {
    return NextResponse.json({ error: "Name, price and at least one image are required" }, { status: 400 });
  }
  upsertProduct(product);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req) {
  const denied = await guard();
  if (denied) return denied;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  deleteProduct(id);
  return NextResponse.json({ ok: true });
}
