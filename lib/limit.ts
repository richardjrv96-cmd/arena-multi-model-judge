import "server-only";

/* A light brake, so one visitor or a bot can't spend the whole OpenRouter budget.
   It lives in memory and each server copy counts on its own, which is enough
   for a public demo. */
const WINDOW_MS = 10 * 60 * 1000;
const calls = new Map<string, number[]>();

export const LIMIT_MESSAGE =
  "You've reached the limit of this demo. Try again in 10 minutes.";

/** Count this call and say whether the visitor went over `max` in 10 minutes. */
export function isOverLimit(req: Request, name: string, max: number): boolean {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const key = `${name}:${ip}`;
  const now = Date.now();
  if (calls.size > 5000) calls.clear();
  const recent = (calls.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  calls.set(key, recent);
  return recent.length > max;
}
