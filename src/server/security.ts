import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

const buckets = new Map<string, { count: number; reset: number }>();

export function sanitizeText(value: unknown, max = 800) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export function rateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  current.count += 1;
  return { allowed: current.count <= limit, remaining: Math.max(0, limit - current.count) };
}

const secret = () => process.env.PROGRESS_SECRET || "dev-only-change-this-secret";
export function signValue(value: string) { return createHmac("sha256", secret()).update(value).digest("base64url"); }
export function verifySignature(value: string, signature: string) {
  const expected = Buffer.from(signValue(value));
  const actual = Buffer.from(signature || "");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
