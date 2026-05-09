"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlowingCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function GlowingCard({ children, className, delay = 0 }: GlowingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className={cn(
        "relative group rounded-lg overflow-hidden glass-panel p-1",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-[-1px] rounded-lg bg-gradient-to-r from-secondary/50 to-accent/50 blur-sm pointer-events-none" />
      </div>
      <div className="relative h-full w-full bg-card/80 backdrop-blur-xl rounded-md z-10 border border-white/5 group-hover:border-white/10 transition-colors">
        {children}
      </div>
    </motion.div>
  );
}
