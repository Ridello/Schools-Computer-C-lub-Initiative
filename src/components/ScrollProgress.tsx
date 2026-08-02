import { motion, useScroll, useSpring } from 'framer-motion';

/** A thin gradient bar across the very top of the viewport that fills as
 * the page is scrolled — smoothed with a spring so it never feels sharp. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 20, mass: 0.3 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-[#3B82F6] via-[#7C3AED] to-[#3B82F6]"
    />
  );
}
