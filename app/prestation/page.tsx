import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { PrestationHero } from "@/components/PrestationHero";
import { pageMetadata, shareImage } from "@/lib/metadata";
import { site } from "@/lib/site";

const BeautyUnivers = dynamic(() =>
  import("@/components/BeautyUnivers").then((m) => m.BeautyUnivers),
);
const SoinsVisage = dynamic(() =>
  import("@/components/SoinsVisage").then((m) => m.SoinsVisage),
);
const MicroneedlingExpert = dynamic(() =>
  import("@/components/MicroneedlingExpert").then((m) => m.MicroneedlingExpert),
);
const BeauteDuRegard = dynamic(() =>
  import("@/components/BeauteDuRegard").then((m) => m.BeauteDuRegard),
);
const MassagesBienEtre = dynamic(() =>
  import("@/components/MassagesBienEtre").then((m) => m.MassagesBienEtre),
);
const EpilationFormations = dynamic(() =>
  import("@/components/EpilationFormations").then((m) => m.EpilationFormations),
);
const StatementBanner = dynamic(() =>
  import("@/components/StatementBanner").then((m) => m.StatementBanner),
);
const PrestationTestimonialsCTA = dynamic(() =>
  import("@/components/PrestationTestimonialsCTA").then(
    (m) => m.PrestationTestimonialsCTA,
  ),
);
const Footer = dynamic(() =>
  import("@/components/Footer").then((m) => m.Footer),
);

export const metadata = pageMetadata({
  path: "/prestation",
  title: "Soins et prestations à Douala",
  description:
    "Découvrez les soins du visage, la beauté du regard, les massages, l’épilation et les formations de Cynthia Cosmétique à Douala.",
  preview: shareImage("prestation", "Soin du visage chez Cynthia Cosmétique à Douala"),
  keywords: [
    "prestations beauté Douala",
    "soins visage Douala",
    "microneedling Douala",
    "microblading Douala",
    "extensions de cils Douala",
    "massage bien-être Douala",
    "épilation Douala",
    "formation beauté Douala",
    "Cynthia Cosmétique prestations",
    "institut beauté Douala Cameroun",
    "catalogue soins beauté Douala",
  ],
});

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "CollectionPage",
	"@id": `${site.url}/prestation`,
	name: "Prestations Cynthia Cosmétique",
	description:
		"Soins du visage, microneedling, microblading, extensions de cils, massages bien-être, épilation et formations — toute notre gamme de prestations à Douala.",
	url: `${site.url}/prestation`,
	mainEntity: {
		"@type": "ItemList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Soins du Visage",
				description:
					"Clean Face Detox, Glow Therapy, Skin Drink et Soin Renaissance — des protocoles sur-mesure pour révéler l'éclat de votre peau.",
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Microneedling Expert",
				description:
					"Traitement avancé pour stimuler la régénération cutanée, réduire les cicatrices et améliorer la texture de la peau.",
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Beauté du Regard",
				description:
					"Microblading, microshading, brow lift, extensions de cils et rehaussement de cils à Douala.",
			},
			{
				"@type": "ListItem",
				position: 4,
				name: "Massages Bien-Être",
				description:
					"Massage relaxant, modelage drainant et soin découverte pour votre bien-être à Douala.",
			},
			{
				"@type": "ListItem",
				position: 5,
				name: "Épilation",
				description:
					"Épilation à la cire ou au fil, précise et confortable pour une peau lisse et douce.",
			},
			{
				"@type": "ListItem",
				position: 6,
				name: "Formations Professionnelles",
				description:
					"Formez-vous aux métiers de la beauté avec Cynthia Cosmétique — soins du visage, beauté du regard et plus.",
			},
		],
	},
};

export default function PrestationPage() {
	return (
		<>
			<Navbar />
			<main className="flex flex-1 flex-col">
				<PrestationHero />
				<BeautyUnivers />
				<SoinsVisage />
				<MicroneedlingExpert />
				<BeauteDuRegard />
				<MassagesBienEtre />
				<EpilationFormations />
				<StatementBanner />
				<PrestationTestimonialsCTA />
			</main>
			<Footer />
			<script
				type="application/ld+json"
				/* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD */
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
		</>
	);
}
