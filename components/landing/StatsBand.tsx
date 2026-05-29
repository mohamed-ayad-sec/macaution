import { palette as p, typo as font } from "./tokens";

const stats = [
  { v: "env. 600 €", l: "objectif : montant moyen récupéré", note: "projection" },
  { v: "18 j", l: "promesse de délai de traitement", note: "objectif" },
  { v: "29 €", l: "tout compris, sans frais cachés", note: "flat" },
  { v: "0 €", l: "si on ne récupère rien", note: "no win, no fee" },
];

export function StatsBand() {
  return (
    <section
      style={{
        padding: "28px 56px",
        background: p.surface,
        borderTop: `1px solid ${p.line}`,
        borderBottom: `1px solid ${p.line}`,
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              borderLeft: i === 0 ? "none" : `1px solid ${p.line}`,
              paddingLeft: i === 0 ? 0 : 24,
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontFamily: font.display,
                fontWeight: font.displayWeight,
                color: p.ink,
                letterSpacing: font.displayLetter,
                lineHeight: 1.05,
              }}
            >
              {s.v}
            </div>
            <div style={{ fontSize: 12.5, color: p.inkSoft, lineHeight: 1.4 }}>{s.l}</div>
            <div
              style={{
                fontSize: 10.5,
                color: p.inkFaint,
                fontFamily: font.mono,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {s.note}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
