import { NavLink } from "react-router-dom";
import { Activity, BarChart3, ChevronLeft, FileText, LayoutDashboard, MessageSquare, Settings, Shield, Users, Mic2, Search, Building2 } from "lucide-react";
import { useUIStore } from "../../stores/uiStore";
import { useAuthStore } from "../../features/auth/stores/authStore";
import { cn } from "../../lib/utils/cn";
import { IconButton } from "../ui/Button";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/voice", label: "Live Voice", icon: Mic2 },
  { to: "/conversations", label: "Conversations", icon: MessageSquare },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings }
];

export const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const role = useAuthStore((s) => s.user?.role);
  const admin = role === "ADMIN" || role === "MANAGER";
  return <aside className={cn("hidden shrink-0 border-r border-[var(--border)] bg-[var(--surface)] transition-[width] duration-200 lg:flex lg:flex-col", sidebarCollapsed ? "w-[72px]" : "w-64")}>
    <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-3">
      {!sidebarCollapsed && <div className="flex items-center gap-2 px-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white"><Activity className="h-4 w-4" /></div><span className="font-bold tracking-tight">PulseAI</span></div>}
      <IconButton label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={toggleSidebar}><ChevronLeft className={cn("h-4 w-4 transition-transform", sidebarCollapsed && "rotate-180")} /></IconButton>
    </div>
    <div className="px-3 py-4">
      {!sidebarCollapsed && <button className="mb-4 flex h-9 w-full items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 text-left text-xs text-[var(--muted)]" onClick={() => useUIStore.getState().setCommandOpen(true)}><Search className="h-4 w-4" /> Search <span className="ml-auto rounded border border-[var(--border)] px-1.5 py-0.5">⌘K</span></button>}
      <nav className="space-y-1">
        {nav.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} title={sidebarCollapsed ? label : undefined} className={({ isActive }) => cn("group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition", isActive ? "bg-[var(--surface-2)] text-[var(--text)]" : "text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]", sidebarCollapsed && "justify-center")}>
          <Icon className="h-4 w-4 shrink-0" />{!sidebarCollapsed && label}
        </NavLink>)}
        {admin && <NavLink to="/admin" title={sidebarCollapsed ? "Admin" : undefined} className={({ isActive }) => cn("group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-[var(--text-2)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]", isActive && "bg-[var(--surface-2)] text-[var(--text)]", sidebarCollapsed && "justify-center")}><Shield className="h-4 w-4" />{!sidebarCollapsed && "Admin"}</NavLink>}
      </nav>
    </div>
    <div className="mt-auto border-t border-[var(--border)] p-3">
      <div className={cn("rounded-lg bg-[var(--surface-2)] p-3", sidebarCollapsed && "p-2")}>
        {!sidebarCollapsed ? <><div className="text-xs font-semibold">Acme Voice Intelligence</div><div className="mt-1 text-[11px] text-[var(--muted)]">Enterprise workspace</div></> : <Building2 className="mx-auto h-4 w-4 text-[var(--muted)]" />}
      </div>
    </div>
  </aside>;
};
