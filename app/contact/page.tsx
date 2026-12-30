import { BookingBanner } from "@/components/BookingBanner";
import { ContactSection } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { MapLocationSection } from "@/components/MapLocationSection";
import { Navbar } from "@/components/Navbar";
import { WhyContactSection } from "@/components/WhyContactSection";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata, shareImage } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact et rendez-vous à Douala",
  description:
    "Retrouvez Cynthia Cosmétique à Makepe, Cour Suprême, près de Domino Market. Consultez les horaires et prenez rendez-vous par téléphone ou sur WhatsApp.",
  preview: shareImage("contact", "Entrée de l’institut Cynthia Cosmétique à Makepe, Douala"),
  keywords: [
    "Cynthia Cosmétique",
    "contact institut beauté Douala",
    "prendre rendez-vous Douala",
    "réservation soin visage Douala",
    "contact Cynthia Cosmétique",
    "institut beauté Douala Cameroun",
    "téléphone institut beauté Douala",
    "adresse Makepe Douala",
    "soins peau Douala contact",
  ],
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${site.url}/contact`,
  name: "Contact — Cynthia Cosmétique",
  description:
    "Contactez Cynthia Cosmétique à Douala pour prendre rendez-vous ou obtenir un devis personnalisé.",
  url: `${site.url}/contact`,
  mainEntity: {
    "@id": `${site.url}/#organisation`,
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        {/* Section 1 — Hero heading */}
        <Reveal
          as="section"
          variant="scroll"
          className="bg-ivory py-16 md:py-24"
        >
          <div className="container-luxe text-center">
            <span className="eyebrow inline-flex items-center gap-2">
              <span className="h-px w-6 bg-gold-deep/60" aria-hidden />
              Contact
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-royal sm:text-5xl lg:text-6xl">
              Prenez rendez-vous
              <br />
              <span className="text-gradient-gold">dès aujourd'hui</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-slate-ink">
              Une question, un devis personnalisé ou simplement envie d'échanger
              ? Répondons ensemble à vos besoins beauté.
            </p>
          </div>
        </Reveal>

        {/* Section 2 — Formulaire + Coordonnées */}
        <ContactSection />

        {/* Section 3 — Bannière réservation */}
        <BookingBanner />

        {/* Section 4 — Pourquoi nous contacter */}
        <WhyContactSection />

        {/* Section 5 — Carte + Localisation */}
        <MapLocationSection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        /* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD */
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
    </>
  );
}
