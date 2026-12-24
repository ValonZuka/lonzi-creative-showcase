import { academyPricesOptions } from "@/lib/academy-queries";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/aq/about";
import { Academy } from "@/components/aq/academy";
import { Companions } from "@/components/aq/companions";
import { Contact } from "@/components/aq/contact";
import { Experience } from "@/components/aq/experience";
import { Footer } from "@/components/aq/footer";
import { Hero } from "@/components/aq/hero";
import { MoodProvider } from "@/components/aq/mood-provider";
import { MobileDesktopNotice } from "@/components/aq/mobile-desktop-notice";
import { Nav } from "@/components/aq/nav";
import { ScrollLynx } from "@/components/aq/scroll-lynx";
import { Services } from "@/components/aq/services";
import { SkillsMarquee } from "@/components/aq/skills-marquee";
import { ThemeProvider } from "@/components/aq/theme-provider";
import { Work } from "@/components/aq/work";
import { brand } from "@/lib/brand";
import { LocaleProvider } from "@/lib/i18n";

const title = `${brand.name} — Software Studio, Tech Academy & Security Labs`;
const description = `${brand.name} builds production web apps and business systems, teaches hands-on Blockchain, FinTech & AWS Cloud courses, and develops security and Web3 products in Prishtina, Kosovo.`;

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(academyPricesOptions()),
  errorComponent: () => <p>Academy could not be loaded. Please refresh the page.</p>,
  notFoundComponent: () => <p>Page not found.</p>,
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
  return (
    <LocaleProvider>
    <ThemeProvider>
      <MoodProvider>
        <ScrollLynx />
        <Nav />
        <MobileDesktopNotice />
        <Companions />
        <main className="relative">
          <Hero />
          <SkillsMarquee />
          <Academy />
          <Work />
          <Services />
          <About />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </MoodProvider>
    </ThemeProvider>
    </LocaleProvider>
  );
}
