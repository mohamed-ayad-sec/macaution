"use client";

import { useState } from "react";
import { palette as p, typo as font, copy } from "./tokens";
import { PlusIcon, ShieldIcon } from "./icons";

const items = [
  {
    q: "C'est légal ?",
    a: "Oui. La mise en demeure est une démarche prévue par le Code civil, ouverte à tout particulier. Notre IA prépare le courrier en s'appuyant sur ton bail, ton état des lieux et la jurisprudence applicable. Tu restes l'expéditeur du courrier — on est juste l'outil qui te fait gagner du temps.",
  },
  {
    q: "Et si je ne récupère rien, je paie quand même ?",
    a: "Non. C'est notre engagement principal : si tu ne récupères pas un centime de ta caution, tu ne paies pas les 29 €. On ne facture qu'en cas de récupération, partielle ou totale.",
  },
  {
    q: "Mes données personnelles, elles sont en sécurité ?",
    a: "Tes données sont hébergées en France, chiffrées au repos et en transit. Tu peux les supprimer à tout moment. Nous sommes conformes au RGPD et ne revendons jamais tes informations. La politique complète est dispo via le lien en pied de page.",
  },
  {
    q: "Combien de temps ça prend ?",
    a: "Notre objectif est de boucler les dossiers en 18 jours en moyenne. Le délai réel dépend de la réactivité de ton ancien propriétaire — la loi lui donne 1 à 2 mois pour restituer la caution selon les cas. On te tient informé à chaque étape.",
  },
  {
    q: "Et si mon proprio refuse encore après la mise en demeure ?",
    a: "On t'aide à préparer la suite : saisine de la commission départementale de conciliation, dossier prêt-à-déposer pour le tribunal judiciaire. Le ticket à 29 € couvre l'envoi de la mise en demeure et un cycle de relances ; on est transparent sur ce qui sort de ce périmètre.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" style={{ padding: "100px 56px", background: p.bg }}>
      <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 64 }}>
        <div>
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
            04 — questions
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: font.display,
              fontWeight: font.displayWeight,
              fontSize: 44,
              lineHeight: 1.05,
              letterSpacing: font.displayLetter,
              color: p.ink,
            }}
          >
            {copy.faqTitle}
          </h2>
          <p
            style={{
              marginTop: 18,
              fontSize: 16,
              lineHeight: 1.6,
              color: p.inkSoft,
              fontFamily: font.body,
              maxWidth: 520,
            }}
          >
            {copy.faqSub}
          </p>
          <div
            style={{
              marginTop: 36,
              padding: "20px",
              background: p.surface,
              border: `1px solid ${p.line}`,
              borderRadius: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: p.sageDeep,
                fontWeight: 600,
                fontSize: 13.5,
                marginBottom: 8,
              }}
            >
              <ShieldIcon />
              Pas trouvé ta réponse ?
            </div>
            <div style={{ fontSize: 13.5, color: p.inkSoft, lineHeight: 1.5 }}>
              Écris-nous à{" "}
              <a
                href="mailto:contact@macaution.fr"
                className="mc-link"
                style={{ color: p.ink, textDecoration: "underline" }}
              >
                contact@macaution.fr
              </a>{" "}
              — on répond sous 24h ouvrées.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                style={{
                  background: p.surface,
                  border: `1px solid ${p.line}`,
                  borderRadius: 14,
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "20px 24px",
                    cursor: "pointer",
                    gap: 24,
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      fontSize: 16.5,
                      fontWeight: 600,
                      fontFamily: font.body,
                      color: p.ink,
                      flex: 1,
                    }}
                  >
                    {it.q}
                  </div>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: isOpen ? p.ink : "transparent",
                      border: `1px solid ${isOpen ? p.ink : p.line}`,
                      color: isOpen ? p.bg : p.ink,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      transition: "transform .25s ease, background .25s ease, color .25s ease",
                    }}
                  >
                    <PlusIcon width="14" height="14" />
                  </div>
                </button>
                <div
                  style={{
                    maxHeight: isOpen ? 400 : 0,
                    overflow: "hidden",
                    transition: "max-height .35s ease",
                  }}
                >
                  <div
                    style={{
                      padding: "0 24px 22px",
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: p.inkSoft,
                      fontFamily: font.body,
                    }}
                  >
                    {it.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
