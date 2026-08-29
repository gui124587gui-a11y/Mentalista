import "server-only";
import { signValue, verifySignature } from "./security";

export const ATTEMPT_COOKIE = "arcano_attempts";
export type AttemptLimit = { failures: number; nextAllowedAt: number };
export type AttemptLimits = Record<string, AttemptLimit>;

export function parseAttemptLimits(raw?: string): AttemptLimits {
  if (!raw) return {};
  const [payload, signature] = raw.split(".");
  if (!payload || !signature || !verifySignature(payload, signature)) return {};
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AttemptLimits;
    return Object.fromEntries(Object.entries(parsed).filter(([id, value]) => {
      const caseId = Number(id);
      return caseId >= 1 && caseId <= 10 && Number.isInteger(value.failures) && value.failures >= 0 && value.failures <= 1000 && Number.isFinite(value.nextAllowedAt);
    }));
  } catch { return {}; }
}

export function encodeAttemptLimits(limits: AttemptLimits) {
  const payload = Buffer.from(JSON.stringify(limits), "utf8").toString("base64url");
  return `${payload}.${signValue(payload)}`;
}
