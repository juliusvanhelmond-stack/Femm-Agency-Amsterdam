import { media } from "../content/media";

type Props = { id: string; sizes?: string; className?: string; imgClassName?: string; priority?: boolean; alt?: string; style?: React.CSSProperties };

/** Local AVIF + WebP renditions with width/height reserved, so nothing jumps while images load. */
export function Img({ id, sizes = "100vw", className, imgClassName = "cover", priority, alt, style }: Props) {
  const m = media[id];
  if (!m) return null;
  const set = (ext: string) => m.sizes.map((w) => `/media/${id}-${w}.${ext} ${w}w`).join(", ");
  const fallback = `/media/${id}-${m.sizes[Math.min(1, m.sizes.length - 1)]}.webp`;
  return (
    <picture className={className} style={style}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={fallback} alt={alt ?? m.alt} width={m.w} height={m.h} loading={priority ? "eager" : "lazy"} decoding={priority ? "sync" : "async"} fetchPriority={priority ? "high" : "auto"} className={imgClassName} />
    </picture>
  );
}

/** Plain URL of one rendition, for components that take an image src string. */
export const src = (id: string, w = 1280) => {
  const m = media[id];
  const best = m ? m.sizes.filter((s) => s <= w).pop() ?? m.sizes[0] : w;
  return `/media/${id}-${best}.webp`;
};
