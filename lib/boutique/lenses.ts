import { shareImage } from "@/lib/metadata";
import type { Product } from "./model";

const visuals = {
	mobile: "/assets/boutique/lentilles-portrait-mobile.avif",
	portrait: "/assets/boutique/lentilles-portrait-douala.webp",
	simple: "/assets/boutique/freshlook-colorblends-paire.webp",
	kit: "/assets/boutique/freshlook-colorblends-coffret.webp",
} as const;

// Les noms commerciaux suivent le nuancier. La couleur affichée est indicative.
export const lenses = {
	id: "CC-LEN-001",
	slug: "lentilles",
	presentation: "colorblends",
	brand: "FreshLook",
	image: visuals.portrait,
	preview: shareImage(
		"lentilles",
		"Lentilles de couleur FreshLook chez Cynthia Cosmétique · Portrait illustratif",
	),
	visuals,
	metaTitle: "Lentilles de couleur FreshLook à Douala",
	version: "colorblends-2026-12-30-v2",
	name: "Lentilles de couleur FreshLook ColorBlends",
	description:
		"Douze teintes à découvrir chez Cynthia Cosmétique à Makepe, Douala. Choisissez la paire seule en boîte ou le kit complet avec accessoires.",
	formats: [
		{
			id: "simple",
			title: "Paire seule",
			contents:
				"Une boîte contient deux lentilles emballées séparément, sans accessoires.",
			imageAlt:
				"Boîte violette FreshLook ColorBlends et ses deux lentilles en emballages individuels",
			preview: shareImage(
				"lentilles-boite",
				"Une boîte FreshLook ColorBlends et les deux lentilles emballées séparément",
			),
			duoPreview: shareImage(
				"lentilles-deux-boites",
				"Deux boîtes FreshLook ColorBlends, une paire par boîte",
			),
			unit: "1 paire",
			duo: "2 paires",
			price: 3000,
			duoPrice: 5000,
		},
		{
			id: "kit",
			title: "Kit complet",
			contents:
				"Le coffret contient une paire en fioles individuelles, un étui de rangement, deux flacons, une pince et un applicateur.",
			imageAlt:
				"Coffret FreshLook ouvert avec les deux fioles, l’étui bicolore, les flacons et les accessoires de pose",
			preview: shareImage(
				"lentilles-kit",
				"Le kit complet FreshLook ColorBlends avec ses accessoires",
			),
			duoPreview: shareImage(
				"lentilles-kits",
				"Deux kits complets FreshLook ColorBlends avec leurs accessoires",
			),
			unit: "1 kit",
			duo: "2 kits",
			price: 6500,
			duoPrice: 12000,
		},
	],
	shades: [
		{ id: "honey", label: "Honey", color: "text-iris-honey" },
		{ id: "brown", label: "Brown", color: "text-iris-brown" },
		{ id: "pure-hazel", label: "Pure Hazel", color: "text-iris-hazel" },
		{ id: "green", label: "Green", color: "text-iris-green" },
		{
			id: "gemstone-green",
			label: "Gemstone Green",
			color: "text-iris-gemstone",
		},
		{ id: "turquoise", label: "Turquoise", color: "text-iris-turquoise" },
		{ id: "gray", label: "Gray", color: "text-iris-gray" },
		{
			id: "sterling-gray",
			label: "Sterling Gray",
			color: "text-iris-sterling",
		},
		{ id: "blue", label: "Blue", color: "text-iris-blue" },
		{
			id: "brilliant-blue",
			label: "Brilliant Blue",
			color: "text-iris-brilliant",
		},
		{
			id: "true-sapphire",
			label: "True Sapphire",
			color: "text-iris-sapphire",
		},
		{ id: "amethyst", label: "Amethyst", color: "text-iris-amethyst" },
	],
	fulfilment: [
		{
			id: "douala",
			title: "Livraison à Douala",
			fee: 1000,
			estimated: true,
			info: "Livraison prévue au plus tard le lendemain, le lundi si vous commandez le samedi. Frais et délai à confirmer.",
			payment: "Paiement à la livraison",
		},
		{
			id: "retrait",
			title: "Retrait à l’institut",
			fee: 0,
			estimated: false,
			info: "Retrait à Makepe, Cour Suprême (Domino Market), après confirmation de votre créneau.",
			payment: "Paiement au retrait",
		},
	],
	followUp:
		"Écrivez à Cynthia sur WhatsApp pour connaître les teintes disponibles et discuter de la livraison.",
} as const satisfies Product;
