"use client";

import { palette as p, typo as font, copy } from "./tokens";
import { useInView } from "./hooks";
import { DocIcon, SparkleIcon, MailIcon } from "./icons";

const steps = [
  {
    n: "01",
    t: "Tu nous envoies ton bail et l'état des lieux",
    d: "Glisse-dépose tes documents. PDF, photos, peu importe — on s'occupe du reste. 5 minutes chrono.",
    Icon: DocIcon,
  },
  {
    n: "02",
    t: "Notre IA analyse, identifie les retenues abusives, rédige la mise en demeure",
    d: "On compare ce que ton proprio te facture à ce que la loi autorise. On rédige le courrier juridique, prêt à envoyer.",
    Icon: SparkleIcon,
  },
  {
    n: "03",
    t: "On envoie en recommandé, on relance, on suit jusqu'à récupération",
    d: "On gère l'envoi, le suivi et les relances. Tu reçois ton virement, on encaisse nos 29 €. Pas de récupération, pas de frais.",
    Icon: MailIcon,
  },
];

export function Comment() {
  const [ref, inView] = useInView(0.15);

  return (
    <section id="comment" ref={ref} style={{ padding: "100px 56px", background: p.bg }}>
      <div style={{ marginBottom: 56 }}>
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
          02 — la méthode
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
          {copy.howTitle}
        </h2>
        <p
          style={{
            marginTop: 18,
            fontSize: 17,
            lineHeight: 1.6,
            color: p.inkSoft,
            fontFamily: font.body,
            maxWidth: 600,
          }}
        >
          {copy.howSub}
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 38,
            left: "15%",
            right: "15%",
            height: 1,
            borderTop: `1px dashed ${p.line}`,
            zIndex: 0,
          }}
        />
        {steps.map((s, i) => {
          const { Icon } = s;
          return (
            <div
              key={i}
              className={`mc-reveal ${inView ? "in" : ""}`}
              style={{
                transitionDelay: `${i * 0.15}s`,
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  background: p.ink,
                  color: p.bg,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  marginBottom: 22,
                }}
              >
                <div style={{ fontSize: 10, fontFamily: font.mono, opacity: 0.6 }}>{s.n}</div>
                <Icon width="20" height="20" />
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontFamily: font.display,
                  fontWeight: font.displayWeight,
                  lineHeight: 1.25,
                  letterSpacing: font.displayLetter,
                  color: p.ink,
                  maxWidth: 300,
                }}
              >
                {s.t}
              </div>
              <div
                style={{
                  fontSize: 14.5,
                  lineHeight: 1.55,
                  color: p.inkSoft,
                  marginTop: 12,
                  maxWidth: 320,
                }}
              >
                {s.d}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
