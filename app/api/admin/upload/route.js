import { NextResponse } from "next/server";
import path from "node:path";
import { getSession } from "../../../../lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!file || typeof file.arrayBuffer !== "function") {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }
  if (file.size > 12 * 1024 * 1024) {
    return NextResponse.json({ error: "File too large (max 12MB)" }, { status: 400 });
  }

  const { default: sharp } = await import("sharp");
  const buf = Buffer.from(await file.arrayBuffer());
  const slug = "u" + Date.now().toString(36);
  const outDir = path.join(process.cwd(), "public", "catalog");

  try {
    await sharp(buf).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(outDir, `${slug}.webp`));
    await sharp(buf).rotate().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(outDir, "t", `${slug}.webp`));
  } catch {
    return NextResponse.json({ error: "Not a valid image" }, { status: 400 });
  }

  return NextResponse.json({ slug });
}
