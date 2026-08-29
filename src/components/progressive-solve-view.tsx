"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3, ShieldAlert } from "lucide-react";
import type { CaseData, CaseStats } from "@/lib/types";
import { scoreFor } from "@/lib/progress";

type SolveResult = {
  solved?: boolean;
  fields?: { culprit: boolean; method: boolean; motive: boolean };
  culprit?: string; method?: string; motive?: string; explanation?: string;
  trueTimeline?: CaseData["timeline"]; keyConnections?: string[]; finale?: boolean;
  message?: string; error?: string; retryAfterSeconds?: number;
  nextAttemptAt?: number; failures?: number;
};

function formatRemaining(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
    : `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function ProgressiveSolveView({ data, stats, onAttempt, onSolved, onRoute }: {
  data: CaseData; stats: CaseStats; onAttempt: () => void; onSolved: () => void; onRoute: () => void;
}) {
  const [form, setForm] = useState({ culpritId: "", methodId: "", motiveId: "" });
  const [result, setResult] = useState<SolveResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let active = true;
    fetch(`/api/cases/${data.id}/solve`, { cache: "no-store" })
      .then((response) => response.json())
      .then((payload: SolveResult) => {
        if (active && payload.nextAttemptAt) {
          setCooldownUntil(payload.nextAttemptAt);
          setNow(Date.now());
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [data.id]);

  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= cooldownUntil) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownUntil]);

  const remaining = useMemo(() => Math.max(0, Math.ceil((cooldownUntil - now) / 1000)), [cooldownUntil, now]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading || remaining > 0) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/cases/${data.id}/solve`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const payload: SolveResult = await response.json();
      setResult(payload);
      if (payload.nextAttemptAt) {
        setCooldownUntil(payload.nextAttemptAt);
        setNow(Date.now());
      }
      if (response.status !== 429) onAttempt();
      if (payload.solved) {
        onSolved();
        localStorage.setItem(`arcano-result-${data.id}`, JSON.stringify(payload));
        window.setTimeout(onRoute, 650);
      }
    } catch {
      setResult({ error: "Falha ao verificar a acusação." });
    } finally { setLoading(false); }
  }

  return <section className="panel">
    <div className="panel-title"><h2>Relatório de acusação</h2><small>VERIFICAÇÃO SEGURA</small></div>
    <p className="narrative">Uma acusação exige três peças coerentes. Cada conclusão errada aumenta o intervalo obrigatório antes da próxima tentativa.</p>
    <form className="solve-form" onSubmit={submit}>
      <div className="field"><label htmlFor="culprit">1 · Quem cometeu o crime?</label><select required id="culprit" value={form.culpritId} onChange={(event) => setForm({ ...form, culpritId: event.target.value })}><option value="">Selecione uma pessoa</option>{data.suspects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div>
      <div className="field"><label htmlFor="method">2 · Como aconteceu?</label><select required id="method" value={form.methodId} onChange={(event) => setForm({ ...form, methodId: event.target.value })}><option value="">Selecione o método</option>{data.methodOptions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div>
      <div className="field"><label htmlFor="motive">3 · Qual foi o motivo?</label><select required id="motive" value={form.motiveId} onChange={(event) => setForm({ ...form, motiveId: event.target.value })}><option value="">Selecione o motivo</option>{data.motiveOptions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div>
      {remaining > 0 && <div className="cooldown-box" role="timer" aria-live="polite"><ShieldAlert size={20}/><div><b>Nova acusação bloqueada</b><span>Revise o dossiê. Próxima tentativa em <strong>{formatRemaining(remaining)}</strong>.</span></div></div>}
      {result && !result.solved && <div className="incorrect"><b>{result.fields ? "Conclusão incorreta." : "Tentativa indisponível."}</b><p>{result.message || result.error}</p>{result.fields && <div className="case-meta"><span className={`badge ${result.fields.culprit ? "" : "red"}`}>Culpado {result.fields.culprit ? "✓" : "×"}</span><span className={`badge ${result.fields.method ? "" : "red"}`}>Método {result.fields.method ? "✓" : "×"}</span><span className={`badge ${result.fields.motive ? "" : "red"}`}>Motivo {result.fields.motive ? "✓" : "×"}</span></div>}</div>}
      <button className="button primary large" disabled={loading || remaining > 0}>{loading ? "Verificando…" : remaining > 0 ? <><Clock3 size={16}/> Tente novamente em {formatRemaining(remaining)}</> : "Confirmar acusação"}</button>
      <small className="ai-disclaimer">Pontuação atual estimada: {scoreFor(stats)} / 100 · Intervalo após erros: 1, 2, 3 minutos e assim por diante.</small>
    </form>
  </section>;
}
