import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils/cn";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }>(
  ({ label, error, className, id, ...props }, ref) => (
    <label className="block space-y-1.5" htmlFor={id}>
      {label && <span className="text-sm font-medium text-[var(--text)]">{label}</span>}
      <input ref={ref} id={id}
        className={cn("h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]", error && "border-[var(--danger)]", className)}
        {...props} />
      {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
    </label>
  )
);
Input.displayName = "Input";
