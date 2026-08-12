import { motion } from "motion/react";
import { WhatsAppIcon } from "./icons.jsx";

export default function WhatsAppFab() {
  return (
    <motion.a
      className="fixed right-5 bottom-5 z-[90] flex h-[52px] w-[52px] items-center justify-center rounded-full border border-navy-deep bg-navy text-on-dark shadow-md transition-colors duration-200 ease-premium hover:bg-bronze-deep"
      href="https://wa.me/233558542830"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <WhatsAppIcon width={24} height={24} />
    </motion.a>
  );
}
