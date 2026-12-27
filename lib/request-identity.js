import { isIP } from "node:net";

export function getTrustedClientIdentity(req) {
  if (process.env.VERCEL === "1") {
    const candidate = req.headers?.["x-real-ip"];
    return typeof candidate === "string" && isIP(candidate) ? candidate : null;
  }
  const candidate = req.ip;
  if (typeof candidate === "string" && isIP(candidate)) return candidate;
  return process.env.NODE_ENV !== "production" ? "local-synthetic-client" : null;
}
