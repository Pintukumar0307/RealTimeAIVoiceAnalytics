import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/navigation/Sidebar";
import { Topbar } from "../components/navigation/Topbar";
import { MobileNav } from "../components/navigation/MobileNav";
import { CommandPalette } from "../components/navigation/CommandPalette";

export const DashboardLayout = () => <div className="flex min-h-screen bg-[var(--bg)]"><Sidebar /><div className="flex min-w-0 flex-1 flex-col"><Topbar /><main className="min-w-0 flex-1 overflow-auto"><Outlet /></main></div><MobileNav /><CommandPalette /></div>;
