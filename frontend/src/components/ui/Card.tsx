import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils/cn";

export const Card = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <section className={cn("rounded-xl border border-[var(--border)] bg-[var(--surface)]", className)} {...props}>{children}</section>
);
export const CardHeader = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4", className)} {...props}>{children}</div>
);
export const CardTitle = ({ children }: { children: ReactNode }) => <h2 className="text-sm font-semibold text-[var(--text)]">{children}</h2>;
export const CardContent = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-5", className)} {...props}>{children}</div>
);
