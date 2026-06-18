"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * ContainerScroll — a 3D scroll-reveal frame.
 * The header content fades/scales while the visual card rotates from a
 * tilted perspective into a flat, full presentation as the user scrolls.
 */
export function ContainerScroll({
  titleComponent,
  children,
}: {
  titleComponent: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const ease = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const rotate = useTransform(ease, [0, 1], [22, 0]);
  const scale = useTransform(ease, [0, 1], [1.04, 0.92]);
  const translateY = useTransform(ease, [0, 1], [0, -90]);
  const headerY = useTransform(ease, [0, 1], [0, -120]);
  const headerOpacity = useTransform(ease, [0, 0.6], [1, 0]);
  const shadow = useTransform(
    ease,
    [0, 1],
    [
      "0 40px 90px -30px rgba(114,102,87,0.55)",
      "0 20px 50px -25px rgba(114,102,87,0.4)",
    ]
  );

  return (
    <div
      ref={ref}
      className="relative -mt-8 flex h-[78rem] items-center justify-center md:h-[92rem]"
      style={{ perspective: "1100px" }}
    >
      <div className="sticky top-24 w-full">
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="mx-auto max-w-4xl px-4 text-center"
        >
          {titleComponent}
        </motion.div>

        <motion.div
          style={{
            rotateX: rotate,
            scale,
            y: translateY,
            boxShadow: shadow,
          }}
          className="mx-auto mt-10 w-full max-w-6xl rounded-[2rem] border border-white/50 bg-white/30 p-3 backdrop-blur-md"
        >
          <div className="grain relative h-[28rem] w-full overflow-hidden rounded-[1.6rem] md:h-[40rem]">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
