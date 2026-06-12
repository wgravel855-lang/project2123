// Demo auth: a signed-ish cookie that gates the app shell. This is intentionally
// lightweight — any email "works" so the demo is frictionless.
//
// PRODUCTION: replace with Supabase Auth. Swap the cookie checks in middleware.ts
// for a Supabase session read, and the login/logout routes for supabase.auth calls.
// The UI never assumes a specific auth backend — it only reads `getDemoUser()`.

export const SESSION_COOKIE = "pp_session";

export interface DemoUser {
  email: string;
  name: string;
  plan: "Free" | "Pro";
}

export function encodeSession(user: DemoUser): string {
  return Buffer.from(JSON.stringify(user)).toString("base64url");
}

export function decodeSession(value: string | undefined): DemoUser | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (parsed && typeof parsed.email === "string") return parsed as DemoUser;
    return null;
  } catch {
    return null;
  }
}

export function nameFromEmail(email: string): string {
  const local = email.split("@")[0] || "there";
  return local
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .slice(0, 32);
}
