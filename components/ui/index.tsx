"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── SectionTitle ───────────────────────────────────────────────────────────

interface SectionTitleProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionTitle({ label, title, description, className }: SectionTitleProps) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-3 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-400"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-4 max-w-2xl text-base text-gray-500 dark:text-gray-400"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
        className
      )}
    >
      {children}
    </span>
  );
}

// ─── Container ───────────────────────────────────────────────────────────────

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>
  );
}
