import type { ReactNode } from "react";
import { cn } from "../../lib/utils/cn";

export const Badge = ({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "warning" | "danger" | "info" }) => {
  const tones = {
    neutral: "bg-[var(--surface-2)] text-[var(--text-2)]",
    success: "bg-emerald-500/10 text-[var(--success)]",
    warning: "bg-amber-500/10 text-[var(--warning)]",
    danger: "bg-red-500/10 text-[var(--danger)]",
    info: "bg-blue-500/10 text-[var(--info)]"
  };
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
};
