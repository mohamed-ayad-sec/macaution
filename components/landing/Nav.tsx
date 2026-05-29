import { palette as p } from "./tokens";
import { BrandMark } from "./BrandMark";
import { ArrowRightIcon } from "./icons";

export function Nav() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "22px 56px",
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: `${p.bg}E6`,
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${p.lineSoft}`,
      }}
    >
      <BrandMark />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 36,
          fontSize: 14,
          color: p.inkSoft,
          fontWeight: 500,
        }}
      >
        <a href="#probleme" style={{ color: "inherit", textDecoration: "none" }} className="mc-link">
          Le problème
        </a>
        <a href="#comment" style={{ color: "inherit", textDecoration: "none" }} className="mc-link">
          Comment ça marche
        </a>
        <a href="#tarif" style={{ color: "inherit", textDecoration: "none" }} className="mc-link">
          Tarif
        </a>
        <a href="#faq" style={{ color: "inherit", textDecoration: "none" }} className="mc-link">
          FAQ
        </a>
      </div>
      <a
        href="#waitlist"
        className="mc-cta mc-cta-primary"
        style={{ background: p.ink, color: p.bg, fontSize: 14, padding: "10px 18px" }}
      >
        Rejoindre la waitlist
        <ArrowRightIcon />
      </a>
    </nav>
  );
}
