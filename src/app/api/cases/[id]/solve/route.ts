import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCase } from "@/data/cases";
import { getCaseSecret } from "@/server/case-secrets";
import { encodeUnlocked, parseUnlocked, UNLOCK_COOKIE } from "@/server/unlock";
import { rateLimit } from "@/server/security";
import { validateAccusation } from "@/lib/validation";

const schema = z.object({ culpritId: z.string().min(1).max(40), methodId: z.string().min(1).max(50), motiveId: z.string().min(1).max(50) });

export async function POST(request: NextRequest, context: RouteContext<"/api/cases/[id]/solve">) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (!rateLimit(`solve:${ip}`, 20, 60_000).allowed) return NextResponse.json({ error: "Muitas tentativas. Respire e revise as pistas." }, { status: 429 });
  const id = Number((await context.params).id);
  const currentCase = getCase(id);
  const secret = getCaseSecret(id);
  if (!currentCase || !secret) return NextResponse.json({ error: "Caso não encontrado." }, { status: 404 });
  const unlocked = parseUnlocked(request.cookies.get(UNLOCK_COOKIE)?.value);
  if (!unlocked.includes(id)) return NextResponse.json({ error: "Este dossiê ainda está bloqueado." }, { status: 403 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Acusação incompleta." }, { status: 400 });
  const { fields, solved } = validateAccusation(parsed.data, secret);
  if (!solved) return NextResponse.json({ solved: false, fields, message: "Algumas peças ainda não se encaixam. Reavalie as conexões antes de acusar novamente." });
  const nextUnlocked = id < 10 ? [...unlocked, id + 1] : unlocked;
  const culprit = currentCase.suspects.find((item) => item.id === secret.culpritId)?.name;
  const method = currentCase.methodOptions.find((item) => item.id === secret.methodId)?.label;
  const motive = currentCase.motiveOptions.find((item) => item.id === secret.motiveId)?.label;
  const response = NextResponse.json({ solved: true, fields, culprit, method, motive, explanation: secret.explanation, trueTimeline: secret.trueTimeline, keyConnections: secret.keyConnections, finale: id === 10 });
  response.cookies.set(UNLOCK_COOKIE, encodeUnlocked(nextUnlocked), { httpOnly: true, sameSite: "lax", secure: (process.env.NEXT_PUBLIC_APP_URL || "").startsWith("https://"), maxAge: 60 * 60 * 24 * 365, path: "/" });
  return response;
}
