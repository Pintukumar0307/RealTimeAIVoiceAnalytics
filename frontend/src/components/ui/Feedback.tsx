import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { cn } from "../../lib/utils/cn";

export const Skeleton = ({ className }: { className?: string }) => <div className={cn("skeleton rounded-lg", className)} />;
export const Spinner = () => <Loader2 className="h-5 w-5 animate-spin text-[var(--primary)]" />;

export const Alert = ({ tone = "info", children }: { tone?: "info" | "success" | "danger"; children: React.ReactNode }) => {
  const Icon = tone === "danger" ? AlertCircle : tone === "success" ? CheckCircle2 : Info;
  return <div className={cn("flex gap-2 rounded-lg border p-3 text-sm", tone === "danger" ? "border-red-500/20 bg-red-500/5 text-[var(--danger)]" : tone === "success" ? "border-emerald-500/20 bg-emerald-500/5 text-[var(--success)]" : "border-blue-500/20 bg-blue-500/5 text-[var(--info)]")}><Icon className="mt-0.5 h-4 w-4 shrink-0" />{children}</div>;
};

export const EmptyState = ({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) => (
  <div className="flex min-h-56 flex-col items-center justify-center text-center">
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-2)]"><Info className="h-5 w-5 text-[var(--muted)]" /></div>
    <h3 className="font-semibold">{title}</h3>
    <p className="mt-1 max-w-sm text-sm text-[var(--muted)]">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);
