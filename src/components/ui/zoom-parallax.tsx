/**
 * Zoom Parallax, from 21st.dev (@shaban, "zoom-parallax"), adapted for FEMM:
 * motion/react import, an overlay that appears as the centre image fills the screen,
 * real alt texts, and a calm fallback for prefers-reduced-motion.
 */
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

interface Image {
  src: string;
  alt?: string;
}

interface ZoomParallaxProps {
  /** Max 7 images; the first one sits in the centre and becomes full screen. */
  images: Image[];
  /** Shown over the centre image once it fills the screen. */
  children?: ReactNode;
}

export function ZoomParallax({ images, children }: ZoomParallaxProps) {
  const container = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);
  const overlay = useTransform(scrollYProgress, [0.72, 0.92], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.72, 0.92], [40, 0]);
  const dim = useTransform(scrollYProgress, [0.6, 0.95], [0, 0.45]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  if (reduced) {
    return (
      <div className="relative h-[90svh] overflow-hidden">
        <img src={images[0].src} alt={images[0].alt ?? ""} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative flex h-full items-end">{children}</div>
      </div>
    );
  }

  return (
    <div ref={container} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {images.map(({ src, alt }, index) => {
          const scale = scales[index % scales.length];
          return (
            <motion.div
              key={index}
              style={{ scale }}
              className={`absolute top-0 flex h-full w-full items-center justify-center ${index === 1 ? "[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]" : ""} ${index === 2 ? "[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]" : ""} ${index === 3 ? "[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]" : ""} ${index === 4 ? "[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]" : ""} ${index === 5 ? "[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]" : ""} ${index === 6 ? "[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]" : ""} `}
            >
              <div className="relative h-[25vh] w-[25vw] overflow-hidden">
                <img src={src} alt={alt ?? ""} className="h-full w-full object-cover" loading="lazy" />
              </div>
            </motion.div>
          );
        })}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />
        <motion.div className="absolute inset-x-0 bottom-0" style={{ opacity: overlay, y: overlayY }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
