"use client";

import { palette as p, typo as font, copy } from "./tokens";
import { useInView } from "./hooks";

const items = [
  {
    big: "1 sur 3",
    small: "locataire ne récupère jamais son dépôt en intégralité",
    source: "Source : Étude CLCV, à vérifier",
  },
  {
    big: "≈ 600 €",
    small: "montant moyen non restitué par dossier",
    source: "Estimation publique, à confirmer",
  },
  {
    big: "40 %",
    small: "des bailleurs dépassent le délai légal de restitution (2 mois)",
    source: "Source à compléter",
  },
];

export function Probleme() {
  const [ref, inView] = useInView(0.2);

  return (
    <section id="probleme" ref={ref} style={{ padding: "100px 56px", background: p.bg }}>
      <div style={{ maxWidth: 760, marginBottom: 56 }}>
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
          01 — le constat
        </div>
        <h2
          style={{
            margin: 0,
            fontFamily: font.display,
            fontWeight: font.displayWeight,
            fontSize: 48,
            lineHeight: 1.05,
            letterSpacing: font.displayLetter,
            color: p.ink,
          }}
        >
          {copy.problemTitle}
        </h2>
        <p
          style={{
            marginTop: 18,
            fontSize: 17,
            lineHeight: 1.6,
            color: p.inkSoft,
            fontFamily: font.body,
          }}
        >
          {copy.problemSub}
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {items.map((it, i) => (
          <div
            key={i}
            className={`mc-reveal ${inView ? "in" : ""}`}
            style={{
              transitionDelay: `${i * 0.1}s`,
              background: p.surface,
              color: p.ink,
              border: `1px solid ${p.line}`,
              borderRadius: 18,
              padding: "32px 28px",
              position: "relative",
            }}
          >
            <div
              style={{
                fontFamily: font.display,
                fontWeight: font.displayWeight,
                fontSize: 72,
                lineHeight: 0.95,
                letterSpacing: font.displayLetter,
                color: p.ink,
              }}
            >
              {it.big}
            </div>
            <div
              style={{
                fontSize: 15.5,
                marginTop: 18,
                lineHeight: 1.45,
                color: p.inkSoft,
                maxWidth: 280,
              }}
            >
              {it.small}
            </div>
            <div
              style={{
                fontSize: 10.5,
                marginTop: 24,
                fontFamily: font.mono,
                color: p.inkFaint,
                borderTop: `1px solid ${p.line}`,
                paddingTop: 14,
              }}
            >
              {it.source}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
