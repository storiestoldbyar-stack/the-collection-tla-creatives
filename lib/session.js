export const SESSION_COOKIE = "tla_admin_session";
const MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12 hours

function toBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(message, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return toBase64Url(signature);
}

export async function createSessionToken(secret) {
  const issuedAt = Date.now().toString();
  const sig = await hmac(issuedAt, secret);
  return `${issuedAt}.${sig}`;
}

export async function isValidSessionToken(token, secret) {
  if (!token || !secret) return false;
  const [issuedAt, sig] = token.split(".");
  if (!issuedAt || !sig) return false;

  const expected = await hmac(issuedAt, secret);
  if (expected !== sig) return false;

  const age = Date.now() - Number(issuedAt);
  if (!Number.isFinite(age) || age < 0 || age > MAX_AGE_MS) return false;

  return true;
}
