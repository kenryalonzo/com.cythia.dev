import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

const SkinConcerns = dynamic(() =>
	import("@/components/SkinConcerns").then((m) => m.SkinConcerns),
);
const Transformation = dynamic(() =>
	import("@/components/Transformation").then((m) => m.Transformation),
);
const FeaturedTreatments = dynamic(() =>
	import("@/components/FeaturedTreatments").then((m) => m.FeaturedTreatments),
);
const Expertise = dynamic(() =>
	import("@/components/Expertise").then((m) => m.Expertise),
);
const Testimonials = dynamic(() =>
	import("@/components/Testimonials").then((m) => m.Testimonials),
);
const Explore = dynamic(() =>
	import("@/components/Explore").then((m) => m.Explore),
);
const FAQ = dynamic(() => import("@/components/FAQ").then((m) => m.FAQ));
const Footer = dynamic(() =>
	import("@/components/Footer").then((m) => m.Footer),
);

export const metadata: Metadata = {
	title: "Accueil",
	alternates: {
		canonical: "https://cynthiacosmetique.com",
	},
	openGraph: {
		url: "https://cynthiacosmetique.com",
	},
};

const faqJsonLd = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: [
		{
			"@type": "Question",
			name: "Le microneedling fait-il mal ?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Un anesthésiant topique est appliqué avant la séance pour minimiser toute inconfort. La plupart des clientes décrivent une sensation de légères picotements.",
			},
		},
		{
			"@type": "Question",
			name: "Combien de séances faut-il ?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "En général, 3 à 6 séances sont recommandées pour des résultats optimaux, espacées de 3 à 4 semaines. Votre protocole sera adapté lors du diagnostic.",
			},
		},
		{
			"@type": "Question",
			name: "Comment se déroule une séance ?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Après un nettoyage approfondi, nous appliquons le protocole adapté à votre peau. La durée moyenne est de 45 minutes à 1 heure.",
			},
		},
		{
			"@type": "Question",
			name: "Quels sont les moyens de paiement ?",
			acceptedAnswer: {
				"@type": "Answer",
				text: "Nous acceptons les paiements en espèces, par Mobile Money (Orange Money, MTN) ainsi que par carte bancaire.",
			},
		},
	],
};

export default function Home() {
	return (
		<>
			<Navbar />
			<main className="flex flex-col">
				<Hero />
				<SkinConcerns />
				<Transformation />
				<FeaturedTreatments />
				<Expertise />
				<Testimonials />
				<Explore />
				<FAQ />
			</main>
			<Footer />
			<script
				type="application/ld+json"
				/* biome-ignore lint/security/noDangerouslySetInnerHtml: static FAQ JSON-LD */
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
			/>
		</>
	);
}
