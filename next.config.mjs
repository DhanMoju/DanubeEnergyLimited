/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./lib/imageLoader.ts", deviceSizes: [640, 828, 1200, 1920], imageSizes: [384] },
};
export default nextConfig;
