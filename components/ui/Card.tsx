"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface CardProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  href,
  className = "",
  hover = true,
}: CardProps) {
  const baseStyles = `bg-white rounded-2xl border border-border overflow-hidden ${
    hover ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1" : ""
  } ${className}`;

  if (href) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <Link href={href} className={`block ${baseStyles}`}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={baseStyles}
    >
      {children}
    </motion.div>
  );
}
