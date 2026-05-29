import { palette as p } from "./tokens";

export function PriceBadge() {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 12px 7px 7px",
        background: p.surface,
        border: `1px solid ${p.line}`,
        borderRadius: 999,
        fontSize: 13,
        color: p.ink,
        fontWeight: 500,
      }}
    >
      <span
        style={{
          background: p.ink,
          color: p.bg,
          fontWeight: 600,
          padding: "4px 10px",
          borderRadius: 999,
          fontSize: 12,
        }}
      >
        29&thinsp;€
      </span>
      tout compris · payé seulement si on récupère
    </div>
  );
}
