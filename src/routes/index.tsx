import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { About } from "@/components/site/About";
import { Academy } from "@/components/site/Academy";
import { Contact, type Topic } from "@/components/site/Contact";
import { Divisions } from "@/components/site/Divisions";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Labs } from "@/components/site/Labs";
import { Nav } from "@/components/site/Nav";
import { Companions } from "@/components/site/Companions";
import { Studio } from "@/components/site/Studio";
import { Experience } from "@/components/site/Experience";
import { BRAND } from "@/lib/brand";
import { LangProvider } from "@/lib/i18n";

const title = `${BRAND.name} — Studio, Academy & Labs | Kompani teknologjie në Kosovë`;
const description =
  "Uebfaqe dhe softuer për biznese, kurse praktike në Blockchain, FinTech dhe AWS, dhe produkte teknologjike nga Prishtina.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [topic, setTopic] = useState<Topic>("studio");
  const [course, setCourse] = useState("");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-site-mood]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          document.documentElement.dataset.siteMood = visible.target.getAttribute("data-site-mood") ?? "cool";
          visible.target.classList.add("section-visible");
        }
      },
      { threshold: [0.12, 0.35, 0.65] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <LangProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-card focus:p-3">
        Kalo te përmbajtja
      </a>
      <Nav />
      <Companions />
      <main id="main">
        <Hero />
        <Divisions />
        <Studio />
        <Labs />
        <Experience />
        <Academy
          onInterest={(c) => {
            setTopic("academy");
            setCourse(c);
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <About />
        <Contact topic={topic} setTopic={setTopic} course={course} />
      </main>
      <Footer />
    </LangProvider>
  );
}
