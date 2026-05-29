import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { StatsBand } from "@/components/landing/StatsBand";
import { Probleme } from "@/components/landing/Probleme";
import { Comment } from "@/components/landing/Comment";
import { Comparatif } from "@/components/landing/Comparatif";
import { FAQ } from "@/components/landing/FAQ";
import { Waitlist } from "@/components/landing/Waitlist";
import { Footer } from "@/components/landing/Footer";

export default function Page() {
  return (
    <main style={{ background: "#F1ECDF", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <StatsBand />
      <Probleme />
      <Comment />
      <Comparatif />
      <FAQ />
      <Waitlist />
      <Footer />
    </main>
  );
}
