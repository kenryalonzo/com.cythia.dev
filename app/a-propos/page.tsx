import { AboutHero } from "@/components/AboutHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Engagement } from "@/components/Engagement";
import { Expertise } from "@/components/Expertise";
import { Fondatrice } from "@/components/Fondatrice";
import { Footer } from "@/components/Footer";
import { ImpactChiffres } from "@/components/ImpactChiffres";
import { InstitutGallery } from "@/components/InstitutGallery";
import { MissionVision } from "@/components/MissionVision";
import { Navbar } from "@/components/Navbar";
import { OurStory } from "@/components/OurStory";
import { PhilosophieBanner } from "@/components/PhilosophieBanner";
import { pageMetadata, shareImage } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/a-propos",
  title: "À propos de l’institut à Douala",
  description:
    "Rencontrez Cynthia, fondatrice de Cynthia Cosmétique. Découvrez son histoire, son approche du soin et les espaces de l’institut à Makepe, Douala.",
  preview: shareImage("a-propos", "Cynthia, fondatrice de Cynthia Cosmétique à Douala"),
  keywords: [
    "Cynthia Cosmétique",
    "histoire institut beauté Douala",
    "fondatrice Cynthia Cosmétique",
    "experte soins peau Douala",
    "institut beauté Cameroun",
    "soins visage Douala",
    "microneedling Douala",
    "expertise beauté Douala",
    "Cynthia fondatrice institut beauté",
  ],
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${site.url}/a-propos`,
  name: "À propos de Cynthia Cosmétique",
  description:
    "Découvrez l'histoire, la mission et l'expertise de Cynthia Cosmétique — institut de beauté premium à Douala spécialisé en soins du visage, microneedling et beauté du regard.",
  url: `${site.url}/a-propos`,
  mainEntity: {
    "@id": `${site.url}/#organisation`,
  },
};

export default function AProposPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <AboutHero />
        <OurStory />
        <Fondatrice />
        <Expertise />
        <ImpactChiffres />
        <Engagement />
        <InstitutGallery />
        <MissionVision />
        <PhilosophieBanner />
        <CtaBanner />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        /* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD */
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
    </>
  );
}
