import "server-only";
import { signValue, verifySignature } from "./security";

export const UNLOCK_COOKIE = "arcano_unlock";

export function parseUnlocked(raw?: string) {
  if (!raw) return [1];
  const [value, signature] = raw.split(".");
  if (!value || !signature || !verifySignature(value, signature)) return [1];
  const ids = value.split("-").map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 10);
  return Array.from(new Set([1, ...ids])).sort((a, b) => a - b);
}

export function encodeUnlocked(ids: number[]) {
  const value = Array.from(new Set([1, ...ids])).sort((a, b) => a - b).join("-");
  return `${value}.${signValue(value)}`;
}
