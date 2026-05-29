import { palette as p, typo as font, copy } from "./tokens";
import { MessageCard } from "./MessageCard";
import { PriceBadge } from "./PriceBadge";
import { ArrowRightIcon, CheckIcon, SparkleIcon } from "./icons";

export function Hero() {
  return (
    <section style={{ position: "relative", padding: "72px 56px 110px", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: "-10%",
            right: "-10%",
            bottom: "-30%",
            height: "70%",
            background: `radial-gradient(60% 100% at 50% 0%, ${p.sageSoft}cc 0%, transparent 65%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -80,
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: p.accentSoft,
            opacity: 0.35,
            filter: "blur(40px)",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px 6px 8px",
              background: p.surface,
              border: `1px solid ${p.line}`,
              borderRadius: 999,
              fontSize: 12.5,
              color: p.inkSoft,
              fontWeight: 500,
              marginBottom: 28,
            }}
          >
            <span
              style={{
                background: p.sage,
                color: p.bg,
                padding: "3px 8px",
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              BÊTA
            </span>
            Lancement été 2026 · rejoins la liste
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: font.display,
              fontWeight: font.displayWeight,
              fontSize: 64,
              lineHeight: 1.02,
              letterSpacing: font.displayLetter,
              color: p.ink,
            }}
          >
            {copy.h1.map((l, i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  color: i === copy.h1.length - 1 ? p.sageDeep : p.ink,
                }}
              >
                {l}
              </span>
            ))}
          </h1>

          <p
            style={{
              marginTop: 24,
              marginBottom: 0,
              fontSize: 18,
              lineHeight: 1.55,
              color: p.inkSoft,
              maxWidth: 560,
              fontFamily: font.body,
            }}
          >
            {copy.sub}
          </p>

          <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
            <a
              href="#waitlist"
              className="mc-cta mc-cta-primary"
              style={{
                background: p.ink,
                color: p.bg,
                boxShadow: "0 12px 32px rgba(15,43,32,0.18)",
              }}
            >
              {copy.cta1} <ArrowRightIcon />
            </a>
            <a
              href="#comment"
              className="mc-cta mc-cta-secondary"
              style={{ borderColor: p.line, color: p.ink }}
            >
              {copy.cta2}
            </a>
          </div>

          <div style={{ display: "flex", gap: 24, marginTop: 28, flexWrap: "wrap" }}>
            {copy.bullets.map((b, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13.5,
                  color: p.inkSoft,
                  fontWeight: 500,
                }}
              >
                <span style={{ color: p.sageDeep }}>
                  <CheckIcon />
                </span>
                {b}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <PriceBadge />
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <MessageCard />
          <div
            style={{
              position: "absolute",
              top: -14,
              right: -14,
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: p.accent,
              color: p.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 20px rgba(216,130,72,0.35)",
            }}
          >
            <SparkleIcon />
          </div>
        </div>
      </div>
    </section>
  );
}
