import * as React from "react";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type ToastInput = { title: string; description?: string; status?: "success" | "error" | "info"; action?: { label: string; onClick: () => void }; duration?: number };
export type ToastItem = ToastInput & { id: string };

export function useAnimatedToastStack({ defaultDuration = 5000, limit = 3 }: { defaultDuration?: number; limit?: number } = {}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const n = useRef(0);
  const dismissToast = useCallback((id: string) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const showToast = useCallback((t: ToastInput) => {
    const id = `t${++n.current}`;
    setToasts((a) => [...a, { ...t, id }].slice(-limit));
    window.setTimeout(() => dismissToast(id), t.duration ?? defaultDuration);
    return id;
  }, [defaultDuration, limit, dismissToast]);
  return { toasts, showToast, dismissToast };
}

export function AnimatedToastStack({ toasts, onDismiss, placement, position, maxVisible = 3, className }: {
  toasts: ToastItem[]; onDismiss: (id: string) => void; placement?: "absolute" | "fixed"; position?: string; maxVisible?: number; className?: string;
}) {
  return (
    <div className={cn(placement === "fixed" ? "fixed" : "absolute", "bottom-4 left-1/2 z-40 flex -translate-x-1/2 flex-col gap-2", className)}>
      <AnimatePresence initial={false}>
        {toasts.slice(-maxVisible).map((t) => (
          <motion.div key={t.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2 text-sm shadow-lg">
            <span className="min-w-0"><span className="block truncate font-medium">{t.title}</span>
              {t.description ? <span className="block truncate text-xs text-muted-foreground">{t.description}</span> : null}</span>
            <span className="flex shrink-0 gap-2">
              {t.action ? <button type="button" onClick={t.action.onClick} className="text-xs font-semibold underline underline-offset-2">{t.action.label}</button> : null}
              <button type="button" aria-label="Dismiss" onClick={() => onDismiss(t.id)} className="text-xs text-muted-foreground">✕</button>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
