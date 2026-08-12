import { create } from "zustand";
import { X, CheckCircle2 } from "lucide-react";
import { IconButton } from "./Button";

interface ToastItem { id: number; message: string; }
interface ToastState { items: ToastItem[]; push: (message: string) => void; remove: (id: number) => void; }

export const useToast = create<ToastState>((set) => ({
  items: [],
  push: (message) => {
    const id = Date.now();
    set((s) => ({ items: [...s.items, { id, message }] }));
    window.setTimeout(() => set((s) => ({ items: s.items.filter((x) => x.id !== id) })), 3500);
  },
  remove: (id) => set((s) => ({ items: s.items.filter((x) => x.id !== id) }))
}));

export const ToastViewport = () => {
  const { items, remove } = useToast();
  return <div className="fixed bottom-5 right-5 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
    {items.map((item) => <div key={item.id} className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm shadow-xl">
      <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
      <span className="flex-1">{item.message}</span>
      <IconButton label="Dismiss" size="sm" onClick={() => remove(item.id)}><X className="h-4 w-4" /></IconButton>
    </div>)}
  </div>;
};
