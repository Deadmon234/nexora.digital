import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { channel, contact, message } = body as {
      channel: string;
      contact: string;
      message: string;
    };

    const notification = {
      channel,
      contact,
      message,
      sentAt: new Date().toISOString(),
    };

    console.log("Notification envoyée", notification);

    return NextResponse.json({ ok: true, notification });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: "Notification impossible" }, { status: 500 });
  }
}
