import { NextRequest, NextResponse } from "next/server";

const WEBHOOK_URL = process.env.LEAD_MAGNET_WEBHOOK_URL;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: "Email requis." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Email invalide." },
        { status: 400 }
      );
    }

    if (WEBHOOK_URL) {
      const webhookRes = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!webhookRes.ok) {
        console.error("Lead magnet webhook error:", webhookRes.status);
        return NextResponse.json(
          { error: "Erreur lors de l'envoi. Reessayez." },
          { status: 500 }
        );
      }
    } else {
      console.log("New lead magnet signup:", { email });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur. Reessayez." },
      { status: 500 }
    );
  }
}
