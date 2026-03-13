import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "bb_admin";

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return null;
  return secret;
}

function sign(payload: string, secret: string) {
  return crypto.createHmac("sha256", secret).update(payload).digest("base64url");
}

export function makeAdminCookieValue(expiresAtMs: number) {
  const secret = getSecret();
  if (!secret) {
    throw new Error("Missing ADMIN_SESSION_SECRET");
  }
  const payload = JSON.stringify({ v: 1, exp: expiresAtMs });
  const sig = sign(payload, secret);
  return `${Buffer.from(payload).toString("base64url")}.${sig}`;
}

export function verifyAdminCookieValue(value: string | undefined | null) {
  const secret = getSecret();
  if (!secret) return false;
  if (!value) return false;
  const [payloadB64, sig] = value.split(".");
  if (!payloadB64 || !sig) return false;
  const payload = Buffer.from(payloadB64, "base64url").toString("utf8");
  const expected = sign(payload, secret);
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  } catch {
    return false;
  }
  try {
    const parsed = JSON.parse(payload) as { exp: number };
    if (!parsed.exp || Date.now() > parsed.exp) return false;
    return true;
  } catch {
    return false;
  }
}

export function isAdminRequest() {
  const cookie = cookies().get(COOKIE_NAME)?.value;
  return verifyAdminCookieValue(cookie);
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;

