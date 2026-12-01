/**
 * Zoom Parallax (after 21st.dev @shaban "zoom-parallax"), adapted for FEMM: a collage of moments that
 * zooms in while you scroll until one room full of guests fills the screen, then a short line appears.
 * Native scroll, no jacking. With reduced motion it is one still picture with the text.
 */
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type Image = { src: string; alt?: string };

const POS = [
  "",
  "[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]",
  "[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]",
  "[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]",
  "[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]",
  "[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]",
  "[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]",
];

export function ZoomParallax({ images, children }: { images: Image[]; children?: ReactNode }) {
  const container = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  const s4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const s5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const s6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const s8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const s9 = useTransform(scrollYProgress, [0, 1], [1, 9]);
  const overlay = useTransform(scrollYProgress, [0.74, 0.92], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.74, 0.92], [30, 0]);
  const dim = useTransform(scrollYProgress, [0.6, 0.95], [0, 0.5]);
  const scales = [s4, s5, s6, s5, s6, s8, s9];

  if (reduced) {
    return (
      <div className="relative h-[80svh] overflow-hidden">
        <img src={images[0].src} alt={images[0].alt ?? ""} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative flex h-full items-end">{children}</div>
      </div>
    );
  }

  return (
    <div ref={container} className="relative h-[260vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {images.map(({ src, alt }, i) => (
          <motion.div key={i} style={{ scale: scales[i % scales.length] }} className={`absolute top-0 flex h-full w-full items-center justify-center ${POS[i] ?? ""}`}>
            <div className="relative h-[25vh] w-[25vw] overflow-hidden rounded-[6px]">
              <img src={src} alt={alt ?? ""} className="h-full w-full object-cover" loading="lazy" />
            </div>
          </motion.div>
        ))}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />
        <motion.div className="absolute inset-x-0 bottom-0" style={{ opacity: overlay, y: overlayY }}>{children}</motion.div>
      </div>
    </div>
  );
}
