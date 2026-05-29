import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendWaitlistConfirmation } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let payload: { email?: string };
  try {
    payload = (await req.json()) as { email?: string };
  } catch {
    return NextResponse.json({ error: "Payload invalide." }, { status: 400 });
  }

  const email = payload.email?.trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Email invalide." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { error: dbError } = await supabase
      .from("waitlist")
      .insert({ email, source: "landing" });

    if (dbError && dbError.code !== "23505") {
      console.error("supabase insert error", dbError);
      return NextResponse.json({ error: "Inscription impossible pour l'instant." }, { status: 500 });
    }

    if (process.env.RESEND_API_KEY) {
      try {
        await sendWaitlistConfirmation(email);
      } catch (mailErr) {
        console.error("resend send error", mailErr);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("waitlist route error", err);
    return NextResponse.json(
      { error: "Service indisponible pour le moment." },
      { status: 503 }
    );
  }
}
