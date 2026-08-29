import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCase } from "@/data/cases";
import { getCaseSecret } from "@/server/case-secrets";
import { encodeUnlocked, parseUnlocked, UNLOCK_COOKIE } from "@/server/unlock";
import { rateLimit } from "@/server/security";
import { validateAccusation } from "@/lib/validation";
import { cooldownSecondsForFailure, remainingCooldownSeconds } from "@/lib/cooldown";
import { ATTEMPT_COOKIE, encodeAttemptLimits, parseAttemptLimits } from "@/server/attempt-limits";

const schema = z.object({ culpritId: z.string().min(1).max(40), methodId: z.string().min(1).max(50), motiveId: z.string().min(1).max(50) });
const cookieOptions = { httpOnly: true, sameSite: "lax" as const, secure: (process.env.NEXT_PUBLIC_APP_URL || "").startsWith("https://"), maxAge: 60 * 60 * 24 * 365, path: "/" };

export async function GET(request: NextRequest, context: RouteContext<"/api/cases/[id]/solve">) {
  const id = Number((await context.params).id);
  if (!getCase(id)) return NextResponse.json({ error: "Caso não encontrado." }, { status: 404 });
  const unlocked = parseUnlocked(request.cookies.get(UNLOCK_COOKIE)?.value);
  if (!unlocked.includes(id)) return NextResponse.json({ error: "Este dossiê ainda está bloqueado." }, { status: 403 });
  const limit = parseAttemptLimits(request.cookies.get(ATTEMPT_COOKIE)?.value)[String(id)];
  const retryAfterSeconds = limit ? remainingCooldownSeconds(limit.nextAllowedAt) : 0;
  return NextResponse.json({ retryAfterSeconds, nextAttemptAt: retryAfterSeconds ? limit.nextAllowedAt : 0, failures: limit?.failures || 0 }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest, context: RouteContext<"/api/cases/[id]/solve">) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (!rateLimit(`solve:${ip}`, 20, 60_000).allowed) return NextResponse.json({ solved: false, error: "Muitas tentativas. Respire e revise as pistas.", retryAfterSeconds: 60, nextAttemptAt: Date.now() + 60_000 }, { status: 429, headers: { "Retry-After": "60" } });
  const id = Number((await context.params).id);
  const currentCase = getCase(id);
  const secret = getCaseSecret(id);
  if (!currentCase || !secret) return NextResponse.json({ error: "Caso não encontrado." }, { status: 404 });
  const unlocked = parseUnlocked(request.cookies.get(UNLOCK_COOKIE)?.value);
  if (!unlocked.includes(id)) return NextResponse.json({ error: "Este dossiê ainda está bloqueado." }, { status: 403 });
  const attemptLimits = parseAttemptLimits(request.cookies.get(ATTEMPT_COOKIE)?.value);
  const currentLimit = attemptLimits[String(id)];
  const retryAfterSeconds = currentLimit ? remainingCooldownSeconds(currentLimit.nextAllowedAt) : 0;
  if (retryAfterSeconds > 0) return NextResponse.json({ solved: false, error: "Aguarde antes de enviar outra acusação.", retryAfterSeconds, nextAttemptAt: currentLimit.nextAllowedAt, failures: currentLimit.failures }, { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Acusação incompleta." }, { status: 400 });
  const { fields, solved } = validateAccusation(parsed.data, secret);
  if (!solved) {
    const failures = (currentLimit?.failures || 0) + 1;
    const cooldownSeconds = cooldownSecondsForFailure(failures);
    const nextAttemptAt = Date.now() + cooldownSeconds * 1000;
    attemptLimits[String(id)] = { failures, nextAllowedAt: nextAttemptAt };
    const response = NextResponse.json({ solved: false, fields, message: `Algumas peças ainda não se encaixam. A próxima tentativa será liberada em ${failures} minuto${failures === 1 ? "" : "s"}.`, retryAfterSeconds: cooldownSeconds, nextAttemptAt, failures });
    response.cookies.set(ATTEMPT_COOKIE, encodeAttemptLimits(attemptLimits), cookieOptions);
    return response;
  }
  const nextUnlocked = id < 10 ? [...unlocked, id + 1] : unlocked;
  const culprit = currentCase.suspects.find((item) => item.id === secret.culpritId)?.name;
  const method = currentCase.methodOptions.find((item) => item.id === secret.methodId)?.label;
  const motive = currentCase.motiveOptions.find((item) => item.id === secret.motiveId)?.label;
  const response = NextResponse.json({ solved: true, fields, culprit, method, motive, explanation: secret.explanation, trueTimeline: secret.trueTimeline, keyConnections: secret.keyConnections, finale: id === 10 });
  delete attemptLimits[String(id)];
  response.cookies.set(UNLOCK_COOKIE, encodeUnlocked(nextUnlocked), cookieOptions);
  response.cookies.set(ATTEMPT_COOKIE, encodeAttemptLimits(attemptLimits), cookieOptions);
  return response;
}
