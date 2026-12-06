import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// The code lives only in the DREAMS_CODE env var (set it in Vercel and in
// .env.local). With no code set, the page stays locked for everyone.
export const DREAMS_COOKIE = "dreams_access";

function digest(value: string) {
  return createHash("sha256").update(`dreams:${value}`).digest();
}

export function codeMatches(input: string) {
  const code = process.env.DREAMS_CODE;
  if (!code) return false;
  return timingSafeEqual(digest(input.trim()), digest(code));
}

// The cookie holds a hash of the code, never the code itself. Changing
// DREAMS_CODE signs everyone out.
export function accessToken() {
  const code = process.env.DREAMS_CODE;
  return code ? digest(code).toString("hex") : null;
}

export async function hasDreamsAccess() {
  const token = accessToken();
  if (!token) return false;
  const value = (await cookies()).get(DREAMS_COOKIE)?.value;
  if (!value || value.length !== token.length) return false;
  return timingSafeEqual(Buffer.from(value), Buffer.from(token));
}
