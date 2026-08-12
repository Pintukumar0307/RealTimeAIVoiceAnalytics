import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils/cn";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "destructive" | "success";
type Size = "sm" | "md" | "lg";

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant; size?: Size; loading?: boolean;
}>(({ className, variant = "primary", size = "md", loading, children, disabled, ...props }, ref) => {
  const variants: Record<Variant, string> = {
    primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-strong)]",
    secondary: "bg-[var(--surface-2)] text-[var(--text)] hover:bg-[var(--surface-3)]",
    outline: "border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--surface-2)]",
    ghost: "text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
    destructive: "bg-[var(--danger)] text-white hover:opacity-90",
    success: "bg-[var(--success)] text-white hover:opacity-90"
  };
  const sizes: Record<Size, string> = {
    sm: "h-8 px-3 text-xs rounded-lg",
    md: "h-10 px-4 text-sm rounded-lg",
    lg: "h-11 px-5 text-sm rounded-xl"
  };
  return (
    <button ref={ref} disabled={disabled || loading}
      className={cn("inline-flex items-center justify-center gap-2 font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50", variants[variant], sizes[size], className)}
      {...props}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
});
Button.displayName = "Button";

export const IconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { label: string; size?: Size }>(
  ({ className, label, size = "md", children, ...props }, ref) => (
    <button ref={ref} aria-label={label} title={label}
      className={cn("inline-flex items-center justify-center rounded-lg text-[var(--text-2)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus:outline-none focus:ring-4 focus:ring-[var(--ring)]",
        size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-10 w-10", className)}
      {...props}>{children}</button>
  )
);
IconButton.displayName = "IconButton";
