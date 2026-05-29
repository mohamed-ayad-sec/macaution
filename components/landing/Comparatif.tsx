import { palette as p, typo as font, copy } from "./tokens";

type Col = {
  name: string;
  cost: string;
  time: string;
  effort: string;
  vibe: string;
  us: boolean;
};

const cols: Col[] = [
  { name: "Avocat", cost: "300 – 800 €", time: "4 – 8 semaines", effort: "Rendez-vous, dossier complet", vibe: "Cher, intimidant", us: false },
  { name: "Médiateur", cost: "Gratuit", time: "2 – 4 mois", effort: "Dossier + patience", vibe: "Long, incertain", us: false },
  { name: "Faire seul", cost: "0 €", time: "Sans limite", effort: "Rédaction juridique, recommandés, relances", vibe: "Stress + paperasse", us: false },
  { name: "MaCaution", cost: "29 € — si on récupère", time: "18 jours visés", effort: "5 minutes pour déposer ton dossier", vibe: "Tu déposes, on s'occupe du reste", us: true },
];

const rows: { label: string; key: keyof Omit<Col, "name" | "us"> }[] = [
  { label: "Coût", key: "cost" },
  { label: "Délai", key: "time" },
  { label: "Ton effort", key: "effort" },
  { label: "Ressenti", key: "vibe" },
];

export function Comparatif() {
  return (
    <section id="tarif" style={{ padding: "100px 56px", background: p.surface }}>
      <div style={{ maxWidth: 760, marginBottom: 48 }}>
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
          03 — le calcul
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
          {copy.compareTitle}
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
          {copy.compareSub}
        </p>
      </div>

      <div
        style={{
          background: p.card,
          border: `1px solid ${p.line}`,
          borderRadius: 18,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "180px repeat(4, 1fr)",
            borderBottom: `1px solid ${p.line}`,
          }}
        >
          <div style={{ padding: "18px 20px" }} />
          {cols.map((c, i) => (
            <div
              key={i}
              style={{
                padding: "18px 18px",
                fontFamily: font.display,
                fontWeight: font.displayWeight,
                fontSize: c.us ? 22 : 18,
                color: p.ink,
                letterSpacing: font.displayLetter,
                background: c.us ? p.sageSoft : "transparent",
                borderLeft: c.us
                  ? `1px solid ${p.sage}`
                  : i === 0
                  ? `1px solid ${p.line}`
                  : "none",
                position: "relative",
              }}
            >
              {c.us && (
                <div
                  style={{
                    position: "absolute",
                    top: -1,
                    right: 12,
                    background: p.accent,
                    color: p.bg,
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "3px 8px",
                    borderRadius: "0 0 6px 6px",
                    fontFamily: font.body,
                    letterSpacing: "0.06em",
                  }}
                >
                  NOTRE OFFRE
                </div>
              )}
              {c.name}
            </div>
          ))}
        </div>
        {rows.map((row, ri) => (
          <div
            key={ri}
            className="mc-row-hover"
            style={{
              display: "grid",
              gridTemplateColumns: "180px repeat(4, 1fr)",
              borderBottom: ri === rows.length - 1 ? "none" : `1px solid ${p.lineSoft}`,
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                fontSize: 12,
                color: p.inkFaint,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontFamily: font.mono,
                display: "flex",
                alignItems: "center",
              }}
            >
              {row.label}
            </div>
            {cols.map((c, i) => (
              <div
                key={i}
                style={{
                  padding: "18px 18px",
                  fontSize: 14.5,
                  color: c.us ? p.ink : p.inkSoft,
                  background: c.us ? p.sageSoft : "transparent",
                  borderLeft: c.us
                    ? `1px solid ${p.sage}`
                    : i === 0
                    ? `1px solid ${p.line}`
                    : "none",
                  display: "flex",
                  alignItems: "center",
                  fontWeight: c.us ? 500 : 400,
                }}
              >
                {c[row.key]}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div
        style={{
          fontSize: 11.5,
          color: p.inkFaint,
          marginTop: 14,
          fontFamily: font.mono,
        }}
      >
        * Tarifs et délais à titre indicatif. MaCaution n'est pas un cabinet d'avocat.
      </div>
    </section>
  );
}
