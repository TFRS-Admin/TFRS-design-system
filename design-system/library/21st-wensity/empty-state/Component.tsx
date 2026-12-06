"use client";
/* Downloaded from 21st.dev (@wensity/empty-state). See meta.json. */
import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, footer, className }: EmptyStateProps) {
  const reduceMotion = useReducedMotion();
  return (
    <div data-wensity-primitive="" className={cn("flex flex-col items-center justify-center gap-4 px-6 py-12 text-center", className)}>
      {icon && (
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 28, mass: 0.6 }}
        >
          {icon}
        </motion.div>
      )}
      <div className="flex flex-col items-center gap-1.5">
        <p className="font-[family-name:var(--primitive-font-display)] text-[15px] font-semibold tracking-[-0.01em] text-[var(--foreground)]">{title}</p>
        {description && <p className="max-w-[22rem] text-[13px] leading-relaxed text-[var(--muted-foreground)]">{description}</p>}
      </div>
      {action && <div className="flex flex-wrap items-center justify-center gap-2">{action}</div>}
      {footer && <div>{footer}</div>}
    </div>
  );
}

export function EmptyStateIllustration({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(
      "flex size-16 items-center justify-center rounded-[var(--primitive-radius-surface)]",
      "border border-[var(--border)]",
      "bg-[color-mix(in_srgb,var(--foreground)_3%,var(--background))]",
      "text-[var(--muted-foreground)]",
      className,
    )}>{children}</div>
  );
}

export default EmptyState;
