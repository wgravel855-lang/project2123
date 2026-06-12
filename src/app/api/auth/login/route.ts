import { NextResponse } from "next/server";
import { SESSION_COOKIE, encodeSession, nameFromEmail, type DemoUser } from "@/lib/auth";

export async function POST(req: Request) {
  const { email } = await req.json().catch(() => ({ email: "" }));
  const clean = (email || "demo@productpulse.ai").toString().trim().toLowerCase();
  const user: DemoUser = { email: clean, name: nameFromEmail(clean), plan: "Pro" };
  const res = NextResponse.json({ ok: true, user });
  res.cookies.set(SESSION_COOKIE, encodeSession(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
