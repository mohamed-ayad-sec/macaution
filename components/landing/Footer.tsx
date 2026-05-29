import type { ReactNode } from "react";
import { palette as p, typo as font } from "./tokens";
import { BrandMark } from "./BrandMark";
import { ShieldIcon } from "./icons";

function FooterCol({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div>
      <div
        style={{
          fontSize: 11,
          color: p.inkFaint,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          fontFamily: font.mono,
          marginBottom: 14,
        }}
      >
        {title}
      </div>
      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {items.map((it, i) => (
          <li key={i} style={{ fontSize: 13.5, color: p.inkSoft }}>
            {typeof it === "string" ? (
              <a
                href="#"
                style={{ color: "inherit", textDecoration: "none" }}
                className="mc-link"
              >
                {it}
              </a>
            ) : (
              it
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      style={{
        background: p.bg,
        padding: "56px 56px 36px",
        borderTop: `1px solid ${p.line}`,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
          gap: 48,
          marginBottom: 48,
        }}
      >
        <div>
          <BrandMark />
          <p
            style={{
              marginTop: 16,
              fontSize: 13.5,
              color: p.inkSoft,
              lineHeight: 1.55,
              maxWidth: 300,
            }}
          >
            L'agent IA qui récupère ton dépôt de garantie. 29 € flat — payé seulement si on
            récupère.
          </p>
        </div>
        <FooterCol
          title="Produit"
          items={["Comment ça marche", "Tarif", "FAQ", "Lancement"]}
        />
        <FooterCol
          title="Légal"
          items={["Mentions légales", "CGV", "Politique de confidentialité", "Cookies"]}
        />
        <FooterCol
          title="Contact"
          items={[
            <a
              key="m"
              href="mailto:contact@macaution.fr"
              style={{ color: "inherit", textDecoration: "none" }}
              className="mc-link"
            >
              contact@macaution.fr
            </a>,
            "macaution.fr",
            "Paris, France",
          ]}
        />
      </div>

      <div
        style={{
          padding: "18px 22px",
          background: p.surface,
          border: `1px solid ${p.line}`,
          borderRadius: 12,
          fontSize: 12.5,
          color: p.inkSoft,
          lineHeight: 1.55,
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        <div style={{ flexShrink: 0, color: p.accent, marginTop: 1 }}>
          <ShieldIcon width="16" height="16" />
        </div>
        <div>
          <strong style={{ color: p.ink }}>MaCaution n&apos;est pas un cabinet d&apos;avocat.</strong>{" "}
          Notre service est un outil d&apos;assistance administrative et de rédaction de courriers. Pour
          un litige nécessitant une procédure judiciaire, consultez un avocat.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 32,
          paddingTop: 24,
          borderTop: `1px solid ${p.line}`,
          fontSize: 12,
          color: p.inkFaint,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>© 2026 MaCaution · Tous droits réservés</div>
        <div style={{ fontFamily: font.mono }}>v0.1 — bêta privée</div>
      </div>
    </footer>
  );
}
