import type { Metadata } from "next";
import { mapLink, type navLinks, productPath, site } from "@/lib/site";

export type Route = (typeof navLinks)[number]["href"];

export const pages = {
	"/": {
		title: "Institut de beauté à Douala, Makepe",
		description:
			"À Makepe, Douala, Cynthia Cosmétique vous accueille pour vos soins du visage, le microneedling et la beauté du regard. Consultez la carte et prenez rendez-vous.",
		type: "WebPage",
	},
	"/prestation": {
		title: "Soins et tarifs à Douala",
		description:
			"Découvrez les tarifs en FCFA des soins du visage, du microneedling, des cils et sourcils, des massages et de l’épilation, ainsi que les formations à Douala.",
		type: "CollectionPage",
	},
	[productPath]: {
		title: "Lentilles de couleur FreshLook à Douala",
		description:
			"Comparez les 12 teintes FreshLook ColorBlends et les prix des lentilles seules ou en kit chez Cynthia Cosmétique à Douala. Livraison ou retrait à Makepe.",
		type: "ItemPage",
	},
	"/a-propos": {
		title: "Cynthia et son institut à Douala",
		description:
			"Rencontrez Cynthia, fondatrice de Cynthia Cosmétique. Découvrez son parcours, son approche du soin et les espaces de l’institut à Makepe, Douala.",
		type: "AboutPage",
	},
	"/contact": {
		title: "Contact et rendez-vous à Makepe, Douala",
		description: `Retrouvez Cynthia Cosmétique à ${site.address}, Douala. Horaires, itinéraire et rendez-vous par téléphone ou WhatsApp au ${site.phone}.`,
		type: "ContactPage",
	},
} satisfies Record<Route, { title: string; description: string; type: string }>;

export function pageMetadata(route: Route): Metadata {
	return metadataForPath(route, pages[route]);
}
export function metadataForPath(
	route: string,
	{ title, description }: { title: string; description: string },
): Metadata {
	const fullTitle = `${title} · ${site.brand}`;
	const images = [
		{
			url: "/cynthia-douala.jpg",
			width: 1200,
			height: 630,
			alt: "Cynthia Cosmétique, institut de beauté à Douala. L’art du soin, l’éclat de soi.",
		},
	];
	return {
		title: fullTitle,
		description,
		alternates: { canonical: route },
		openGraph: {
			title: fullTitle,
			description,
			url: route,
			type: "website",
			locale: "fr_CM",
			siteName: site.brand,
			images,
		},
		twitter: {
			card: "summary_large_image",
			title: fullTitle,
			description,
			images,
		},
	};
}

const salonId = `${site.url}/#organisation`;
const websiteId = `${site.url}/#site`;
export const salon = {
	"@type": "BeautySalon",
	"@id": salonId,
	name: site.brand,
	url: site.url,
	description: pages["/"].description,
	telephone: site.phoneRaw,
	email: site.email,
	logo: `${site.url}/icon-512.png`,
	image: `${site.url}/cynthia-douala.jpg`,
	address: {
		"@type": "PostalAddress",
		streetAddress: site.address,
		addressLocality: site.city,
		addressRegion: "Littoral",
		addressCountry: "CM",
	},
	areaServed: { "@type": "City", name: site.city },
	currenciesAccepted: "XAF",
	hasMap: mapLink,
	hasOfferCatalog: {
		"@type": "OfferCatalog",
		"@id": `${site.url}/prestation#carte`,
		name: "Prestations et tarifs à Douala",
	},
	founder: { "@type": "Person", name: "Cynthia", url: `${site.url}/a-propos` },
	openingHoursSpecification: [
		{
			"@type": "OpeningHoursSpecification",
			dayOfWeek: [
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday",
			],
			opens: site.opens,
			closes: site.closes,
		},
	],
	sameAs: [site.instagram, site.facebook, site.tiktok, site.linkedin],
};

export const website = {
	"@type": "WebSite",
	"@id": websiteId,
	name: site.brand,
	url: site.url,
	inLanguage: "fr-CM",
	publisher: { "@id": salonId },
};
