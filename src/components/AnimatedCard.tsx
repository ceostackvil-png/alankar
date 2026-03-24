import { motion } from "framer-motion";
import { ReactNode } from "react";

type AnimatedCardProps = {
  children: ReactNode;
  className?: string;
};

export default function AnimatedCard({ children, className = "" }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01, boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}
      className={`group bg-white rounded-xl shadow-sm hover:shadow-lg transition will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}


