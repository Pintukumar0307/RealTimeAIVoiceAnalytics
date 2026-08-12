export const logger = {
  info: (...args: unknown[]) => console.info("[PulseAI]", ...args),
  warn: (...args: unknown[]) => console.warn("[PulseAI]", ...args),
  error: (...args: unknown[]) => console.error("[PulseAI]", ...args)
};
