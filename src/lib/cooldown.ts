export function cooldownSecondsForFailure(failures: number) {
  return Math.max(1, Math.floor(failures)) * 60;
}

export function remainingCooldownSeconds(nextAllowedAt: number, now = Date.now()) {
  return Math.max(0, Math.ceil((nextAllowedAt - now) / 1000));
}
