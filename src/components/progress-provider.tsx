"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createStats, defaultProgress, loadProgress, saveProgress } from "@/lib/progress";
import type { PlayerProgress } from "@/lib/types";
type Value = { progress: PlayerProgress; hydrated: boolean; updateCase: (id: number, updater: (stats: PlayerProgress["stats"][string]) => PlayerProgress["stats"][string]) => void; completeCase: (id: number) => void; reset: () => void };
const Context = createContext<Value | null>(null);
export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<PlayerProgress>(defaultProgress); const [hydrated, setHydrated] = useState(false);
  useEffect(() => { const local = loadProgress(); fetch("/api/progress", { cache: "no-store" }).then((r) => r.json()).then((server: { unlocked?: number[] }) => { const u = server.unlocked || [1]; const merged = { ...local, completed: Array.from(new Set([...local.completed, ...u.filter((id) => id < Math.max(...u))])) }; setProgress(merged); saveProgress(merged); }).catch(() => setProgress(local)).finally(() => setHydrated(true)); }, []);
  const updateCase = useCallback((id: number, updater: (stats: PlayerProgress["stats"][string]) => PlayerProgress["stats"][string]) => setProgress((current) => { const key = String(id); const next = { ...current, currentCase: id, stats: { ...current.stats, [key]: updater(current.stats[key] || createStats()) } }; saveProgress(next); return next; }), []);
  const completeCase = useCallback((id: number) => setProgress((current) => { const next = { ...current, currentCase: Math.min(10, id + 1), completed: Array.from(new Set([...current.completed, id])) }; saveProgress(next); return next; }), []);
  const reset = useCallback(() => { const next = defaultProgress(); setProgress(next); saveProgress(next); }, []);
  const value = useMemo(() => ({ progress, hydrated, updateCase, completeCase, reset }), [progress, hydrated, updateCase, completeCase, reset]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useProgress() { const value = useContext(Context); if (!value) throw new Error("Missing ProgressProvider"); return value; }
