// Static-export image loader: phones get the 828px "-sm" copy, larger screens the full photo.
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (/\.jpe?g$/i.test(src) && width <= 828) return src.replace(/\.jpe?g$/i, "-sm.jpg");
  return src;
}
