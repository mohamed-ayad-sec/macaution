"use client";

import { useEffect, useState } from "react";
import { palette as p, typo as font } from "./tokens";
import { useInView } from "./hooks";
import { CheckIcon, SparkleIcon } from "./icons";

export function MessageCard() {
  const [ref, inView] = useInView();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timers = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 2200),
      setTimeout(() => setStep(3), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const items = [
    { label: "Dossier analysé", sub: "Retenues abusives identifiées", doneAt: 0 },
    { label: "Mise en demeure rédigée", sub: "Recommandé en cours d'envoi", doneAt: 1 },
    { label: "Propriétaire relancé", sub: "Réponse reçue · J+12", doneAt: 2 },
  ];

  return (
    <div
      ref={ref}
      style={{
        width: 340,
        background: p.card,
        borderRadius: 18,
        padding: "20px 18px 22px",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.7) inset, 0 24px 60px rgba(15,43,32,0.14), 0 4px 12px rgba(15,43,32,0.06)",
        border: `1px solid ${p.line}`,
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: p.sageSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: p.sageDeep,
          }}
        >
          <SparkleIcon />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: p.ink }}>Dossier #2143</div>
          <div style={{ fontSize: 12, color: p.inkFaint }}>Caution · Appartement Belleville</div>
        </div>
        <div style={{ fontSize: 11, color: p.inkFaint, fontFamily: font.mono }}>
          {step < 3 ? "en cours" : "terminé"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
        {items.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              opacity: step >= it.doneAt ? 1 : 0.35,
              transition: "opacity .35s ease",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                flexShrink: 0,
                marginTop: 1,
                background:
                  step > it.doneAt ? p.sage : step === it.doneAt ? p.accentSoft : p.lineSoft,
                border: `1.5px solid ${step >= it.doneAt ? p.sage : p.line}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                transition: "background .3s, border-color .3s",
              }}
            >
              {step > it.doneAt && <CheckIcon width="10" height="10" />}
              {step === it.doneAt && (
                <span className="mc-pulse-dot" style={{ background: p.accent }} />
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: step > it.doneAt ? 500 : 600,
                  color: p.ink,
                }}
              >
                {it.label}
              </div>
              <div style={{ fontSize: 12, color: p.inkFaint, marginTop: 2 }}>{it.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: `1px dashed ${p.line}`,
          paddingTop: 14,
          marginTop: 4,
          opacity: step >= 3 ? 1 : 0,
          transform: step >= 3 ? "translateY(0)" : "translateY(8px)",
          transition: "opacity .5s ease, transform .5s ease",
        }}
      >
        <div
          style={{
            background: p.sage,
            color: p.bg,
            borderRadius: 12,
            padding: "14px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "rgba(255,255,255,.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CheckIcon width="16" height="16" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Caution récupérée</div>
            <div style={{ fontSize: 11.5, opacity: 0.85 }}>Virement reçu · 18 jours</div>
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              fontFamily: font.accent,
              letterSpacing: "-0.01em",
            }}
          >
            +612 €
          </div>
        </div>
      </div>
    </div>
  );
}
