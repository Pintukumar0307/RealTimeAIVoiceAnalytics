import { Bell, ChevronRight, Menu, Moon, Search, Sun, Wifi } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useUIStore } from "../../stores/uiStore";
import { IconButton } from "../ui/Button";
import { useState } from "react";

export const Topbar = () => {
  const { pathname } = useLocation();
  const { theme, toggleTheme, setCommandOpen, setMobileNav } = useUIStore();
  const [notifications] = useState(3);
  const label = pathname.split("/").filter(Boolean).map((x) => x.replace(/-/g, " ")).join(" / ") || "Dashboard";
  return <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 lg:px-6">
    <div className="flex items-center gap-2">
      <IconButton label="Open navigation" className="lg:hidden" onClick={() => setMobileNav(true)}><Menu className="h-5 w-5" /></IconButton>
      <div className="hidden items-center gap-2 text-sm text-[var(--muted)] sm:flex"><span>Workspace</span><ChevronRight className="h-4 w-4" /><span className="capitalize text-[var(--text)]">{label}</span></div>
    </div>
    <div className="flex items-center gap-1">
      <button onClick={() => setCommandOpen(true)} className="mr-2 hidden h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 text-xs text-[var(--muted)] md:flex"><Search className="h-4 w-4" />Search<span className="ml-3 rounded border px-1">⌘K</span></button>
      <div className="mr-2 hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--success)] sm:flex"><Wifi className="h-3 w-3" /> Connected</div>
      <IconButton label="Toggle theme" onClick={toggleTheme}>{theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</IconButton>
      <IconButton label={`Notifications (${notifications} unread)`}><div className="relative"><Bell className="h-4 w-4" /><span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--danger)] px-1 text-[9px] font-bold text-white">{notifications}</span></div></IconButton>
      <div className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-bold text-white">PK</div>
    </div>
  </header>;
};
