import { notFound } from "next/navigation";
import { getProduct } from "../../../lib/db";
import ProductView from "../../../components/ProductView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Not found — ASH.CO" };
  return {
    title: `${product.name} — ASH.CO`,
    description: product.blurb,
    openGraph: { images: [`/catalog/${product.imgs[0]}.webp`] },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product || product.hidden) notFound();
  return <ProductView product={product} />;
}
