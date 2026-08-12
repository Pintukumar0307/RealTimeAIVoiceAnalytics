import { NavLink } from "react-router-dom";
import { X, LayoutDashboard, Mic2, MessageSquare, BarChart3, FileText, Settings, Shield } from "lucide-react";
import { useUIStore } from "../../stores/uiStore";
import { cn } from "../../lib/utils/cn";

export const MobileNav = () => {
  const { mobileNavOpen, setMobileNav } = useUIStore();
  if (!mobileNavOpen) return null;
  const links = [
    ["/dashboard","Dashboard",LayoutDashboard],["/voice","Live Voice",Mic2],["/conversations","Conversations",MessageSquare],["/analytics","Analytics",BarChart3],["/documents","Documents",FileText],["/settings","Settings",Settings],["/admin","Admin",Shield]
  ] as const;
  return <div className="fixed inset-0 z-[70] lg:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setMobileNav(false)} /><div className="absolute inset-y-0 left-0 w-72 border-r border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl">
    <div className="mb-6 flex items-center justify-between"><div className="font-bold">PulseAI</div><button onClick={() => setMobileNav(false)}><X className="h-5 w-5" /></button></div>
    <nav className="space-y-1">{links.map(([to,label,Icon]) => <NavLink onClick={() => setMobileNav(false)} key={to} to={to} className={({isActive}) => cn("flex h-10 items-center gap-3 rounded-lg px-3 text-sm", isActive ? "bg-[var(--surface-2)] font-semibold" : "text-[var(--text-2)] hover:bg-[var(--surface-2)]")}><Icon className="h-4 w-4" />{label}</NavLink>)}</nav>
  </div></div>;
};
