import { NextResponse } from "next/server";
import { createToken } from "@/lib/auth";
import { verifyCredentials } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    const user = verifyCredentials(String(username || ""), String(password || ""));

    if (!user) {
      return NextResponse.json({ ok: false, error: "Identifiants invalides" }, { status: 401 });
    }

    const token = await createToken({ username: user.username, role: user.role });
    return NextResponse.json({ ok: true, token, user: { username: user.username, role: user.role } });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: "Échec d'authentification" }, { status: 500 });
  }
}
