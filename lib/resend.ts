import { Resend } from "resend";

export function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is missing.");
  return new Resend(key);
}

export async function sendWaitlistConfirmation(toEmail: string) {
  const from = process.env.RESEND_FROM_EMAIL ?? "onboarding@macaution.fr";
  const resend = getResend();
  return resend.emails.send({
    from,
    to: toEmail,
    subject: "Bienvenue sur la waitlist MaCaution",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; color: #1F3D2E;">
        <h1 style="font-family: Georgia, serif; font-size: 28px; margin: 0 0 16px;">C'est noté.</h1>
        <p style="font-size: 15px; line-height: 1.55;">
          Merci de t'être inscrit à la waitlist de <strong>MaCaution</strong>.
        </p>
        <p style="font-size: 15px; line-height: 1.55;">
          On te préviendra dès le lancement (été 2026) et tu bénéficieras du tarif préférentiel des early adopters.
        </p>
        <p style="font-size: 13px; color: #52614F; margin-top: 32px;">
          Tu peux te désinscrire à tout moment en répondant à ce mail.
        </p>
      </div>
    `,
  });
}
