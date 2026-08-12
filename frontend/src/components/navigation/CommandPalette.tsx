import { useEffect, useMemo, useState } from "react";
import { Command, FileText, MessageSquare, Search, X, LayoutDashboard, Mic2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useUIStore } from "../../stores/uiStore";

const items = [
  ["/dashboard","Dashboard",LayoutDashboard],["/voice","Live Voice",Mic2],["/conversations","Conversations",MessageSquare],["/documents","Documents",FileText]
] as const;

export const CommandPalette = () => {
  const { commandOpen, setCommandOpen } = useUIStore();
  const navigate = useNavigate();
  const [query,setQuery] = useState("");
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCommandOpen(!commandOpen); } if (e.key === "Escape") setCommandOpen(false); };
    window.addEventListener("keydown",fn); return () => window.removeEventListener("keydown",fn);
  }, [commandOpen,setCommandOpen]);
  const filtered = useMemo(() => items.filter(([,label]) => label.toLowerCase().includes(query.toLowerCase())), [query]);
  if (!commandOpen) return null;
  return <div className="fixed inset-0 z-[90] bg-black/40 p-4 backdrop-blur-sm"><div className="mx-auto mt-[12vh] w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
    <div className="flex items-center gap-3 border-b border-[var(--border)] px-4"><Search className="h-4 w-4 text-[var(--muted)]" /><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search navigation..." className="h-12 flex-1 bg-transparent text-sm outline-none" /><button onClick={()=>setCommandOpen(false)}><X className="h-4 w-4" /></button></div>
    <div className="p-2">{filtered.map(([to,label,Icon]) => <button key={to} onClick={()=>{navigate(to);setCommandOpen(false);}} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-[var(--surface-2)]"><Icon className="h-4 w-4 text-[var(--muted)]" /><span>{label}</span><span className="ml-auto text-xs text-[var(--muted)]">Navigate</span></button>)}</div>
    <div className="border-t border-[var(--border)] px-4 py-2 text-[11px] text-[var(--muted)]"><Command className="mr-1 inline h-3 w-3" />K to open · Esc to close</div>
  </div></div>;
};
