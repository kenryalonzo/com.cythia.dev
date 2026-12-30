import type { Metadata } from "next";
import { site } from "./site";

export type ShareImage = {
	url: string;
	width: number;
	height: number;
	alt: string;
};

export function shareImage(name: string, alt: string): ShareImage {
	return { url: `/assets/partage/${name}.jpg`, width: 1200, height: 630, alt };
}

type PageDetails = {
	path: string;
	title: string;
	description: string;
	preview: ShareImage;
	keywords?: string[];
	social?: { url: string; title: string; description: string };
};

export function pageMetadata({
	path,
	title,
	description,
	preview,
	keywords,
	social,
}: PageDetails): Metadata {
	const canonical = new URL(path, site.url).href;
	const card = {
		title: social?.title ?? `${title} · ${site.brand}`,
		description: social?.description ?? description,
		images: [
			{
				...preview,
				url: new URL(preview.url, site.url).href,
				type: "image/jpeg",
			},
		],
	};

	return {
		title,
		description,
		...(keywords && { keywords }),
		alternates: { canonical },
		openGraph: {
			...card,
			url: social?.url ?? canonical,
			type: "website",
			locale: "fr_CM",
			siteName: site.brand,
		},
		twitter: { ...card, card: "summary_large_image" },
	};
}

export const homeMetadata = pageMetadata({
	path: "/",
	title: "Institut de beauté à Douala",
	description:
		"Découvrez les soins du visage, le microneedling et la beauté du regard chez Cynthia Cosmétique à Makepe, Douala. Prenez rendez-vous avec l’institut.",
	preview: shareImage(
		"accueil",
		"Cynthia Cosmétique, institut de beauté à Douala",
	),
});
