"use client";

import { useState, type FormEvent } from "react";
import { palette as p, typo as font, copy } from "./tokens";
import { ArrowRightIcon, CheckIcon, LockIcon, MailIcon, ShieldIcon } from "./icons";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      setError("Format d'email invalide. Vérifie ta saisie.");
      return;
    }
    if (!consent) {
      setError("Coche la case de consentement pour continuer.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Une erreur est survenue. Réessaie dans un instant.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="waitlist"
      style={{
        padding: "120px 56px",
        background: p.ink,
        color: p.bg,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, opacity: 0.08, pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox="0 0 1320 600" preserveAspectRatio="none">
          <defs>
            <pattern id="dotgridW" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill={p.bg} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgridW)" />
        </svg>
      </div>
      <div style={{ position: "relative", maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            fontFamily: font.mono,
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: p.accent,
            marginBottom: 14,
          }}
        >
          05 — rejoins-nous
        </div>
        <h2
          style={{
            margin: 0,
            fontFamily: font.display,
            fontWeight: font.displayWeight,
            fontSize: 56,
            lineHeight: 1.02,
            letterSpacing: font.displayLetter,
          }}
        >
          {copy.waitlistTitle}
        </h2>
        <p
          style={{
            marginTop: 18,
            fontSize: 17.5,
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.7)",
            fontFamily: font.body,
            maxWidth: 560,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {copy.waitlistSub}
        </p>

        {!submitted ? (
          <form onSubmit={submit} style={{ marginTop: 36, maxWidth: 520, marginLeft: "auto", marginRight: "auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "stretch",
                gap: 0,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 999,
                padding: 6,
                transition: "border-color .15s",
              }}
            >
              <input
                className="mc-input"
                type="email"
                placeholder="ton.email@exemple.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px 18px",
                  border: "none",
                  background: "transparent",
                  fontSize: 15,
                  color: p.bg,
                  fontFamily: font.body,
                }}
              />
              <button
                type="submit"
                disabled={loading}
                className="mc-cta"
                style={{
                  background: p.accent,
                  color: "#fff",
                  border: "none",
                  padding: "12px 22px",
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? "wait" : "pointer",
                }}
              >
                {loading ? "Envoi…" : "Rejoindre"}
                {!loading && <ArrowRightIcon />}
              </button>
            </div>
            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                marginTop: 18,
                fontSize: 13,
                color: "rgba(255,255,255,0.7)",
                textAlign: "left",
                cursor: "pointer",
                maxWidth: 520,
              }}
            >
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                style={{ marginTop: 2, accentColor: p.accent, flexShrink: 0 }}
              />
              <span>
                J'accepte que MaCaution conserve mon email pour me prévenir du lancement. Je peux me
                désinscrire à tout moment.{" "}
                <a
                  href="#"
                  className="mc-link"
                  style={{ color: p.bg, textDecoration: "underline" }}
                >
                  Politique de confidentialité
                </a>
                .
              </span>
            </label>
            {error && (
              <div
                className="mc-fade-up"
                style={{ marginTop: 14, fontSize: 13.5, color: p.accent, fontWeight: 500 }}
              >
                {error}
              </div>
            )}
          </form>
        ) : (
          <div
            className="mc-fade-up"
            style={{
              marginTop: 36,
              maxWidth: 520,
              marginLeft: "auto",
              marginRight: "auto",
              padding: "28px 28px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 18,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: p.sage,
                color: p.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <CheckIcon width="22" height="22" />
            </div>
            <div
              style={{
                fontFamily: font.display,
                fontWeight: font.displayWeight,
                fontSize: 26,
                color: p.bg,
                letterSpacing: font.displayLetter,
              }}
            >
              C'est noté.
            </div>
            <div
              style={{
                fontSize: 15,
                color: "rgba(255,255,255,0.7)",
                marginTop: 8,
                lineHeight: 1.55,
              }}
            >
              On t'a envoyé un email de confirmation à{" "}
              <strong style={{ color: p.bg }}>{email}</strong>. Tu auras accès en priorité et au
              tarif préférentiel au lancement.
            </div>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            marginTop: 32,
            fontSize: 13,
            color: "rgba(255,255,255,0.6)",
            flexWrap: "wrap",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <LockIcon />
            Données hébergées en France
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <ShieldIcon />
            Conforme RGPD
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MailIcon />
            Désinscription en 1 clic
          </span>
        </div>
      </div>
    </section>
  );
}
