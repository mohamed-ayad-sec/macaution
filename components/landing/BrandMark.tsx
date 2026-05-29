import { palette as p } from "./tokens";

export function BrandMark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width="28" height="28" viewBox="0 0 28 28">
        <rect x="0" y="0" width="28" height="28" rx="8" fill={p.sage} />
        <path
          d="M7 18 L7 10 L10 10 L14 16 L18 10 L21 10 L21 18"
          stroke={p.bg}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="22" cy="7" r="3" fill={p.accent} />
      </svg>
      <span style={{ fontWeight: 600, fontSize: 18, color: p.ink, letterSpacing: "-0.01em" }}>
        MaCaution
      </span>
    </div>
  );
}
