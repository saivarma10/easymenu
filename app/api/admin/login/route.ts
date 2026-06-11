import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, getAdminToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const password = body.password as string | undefined;

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE, getAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
