import { motion } from "motion/react";

/**
 * Scroll-reveal wrapper. Fast, subtle, purposeful — a short fade + rise,
 * triggered once when the element nears the viewport. MotionConfig (see
 * main.jsx) makes this automatically respect prefers-reduced-motion.
 */
export default function Reveal({ as = "div", delay = 0, className = "", children, ...rest }) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -200px 0px" }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: delay / 1000 }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
