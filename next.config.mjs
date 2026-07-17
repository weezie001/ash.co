/** @type {import('next').NextConfig} */
const nextConfig = {
  // Catalog images are pre-optimized to WebP at build-prep time (scripts/prep-images.mjs),
  // so we serve them statically instead of routing through the image optimizer.
  images: { unoptimized: true },
  outputFileTracingRoot: process.cwd(),
  // Hide the dev-only tools badge. Note: the "N Issues" overlay is triggered by
  // browser extensions (e.g. Bitdefender's bis_skin_checked attribute) mutating
  // the DOM before hydration — it never appears in a production build.
  devIndicators: false,
};

export default nextConfig;
