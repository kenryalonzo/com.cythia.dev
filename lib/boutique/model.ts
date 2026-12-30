import type { ShareImage } from "@/lib/metadata";

export type Shade = { id: string; label: string; color: string };
export type Format = {
	preview?: ShareImage;
	duoPreview?: ShareImage;
	contents?: string;
	id: string;
	title: string;
	price: number;
	unit: string;
} & ({ duo: string; duoPrice: number } | { duo?: never; duoPrice?: never });
export type Fulfilment = {
	id: string;
	title: string;
	fee: number;
	estimated: boolean;
	info: string;
	payment: string;
};
type ProductInfo = {
	id: string;
	slug: string;
	version: string;
	name: string;
	brand: string;
	metaTitle: string;
	description: string;
	image: string;
	preview: ShareImage;
	followUp: string;
};

type LensFormat = Format & {
	duoPrice: number;
	duo: string;
	contents: string;
	imageAlt: string;
};
export type LensProduct = ProductInfo & {
	presentation: "colorblends";
	formats: readonly [LensFormat & { id: "simple" }, LensFormat & { id: "kit" }];
	shades: readonly [Shade, ...Shade[]];
	fulfilment: readonly [
		Fulfilment & { id: "douala" },
		Fulfilment & { id: "retrait" },
	];
	visuals: { portrait: string; simple: string; kit: string; mobile: string };
};
export type Product =
	| LensProduct
	| (ProductInfo & {
			presentation: "standard";
			formats: readonly [Format, ...Format[]];
			shades: readonly Shade[];
			fulfilment: readonly [Fulfilment, ...Fulfilment[]];
	  });
export type Selection = {
	format: string;
	shade?: string;
	secondShade?: string;
	quantity: number;
};
export type Query = Record<string, string | string[] | undefined>;

// Seuls les choix explicites de la publicité ou de la cliente entrent dans le message.
export function requestedSelection(
	offer: Product,
	query: Query,
): Partial<Selection> {
	const format = offer.formats.find((option) => option.id === query.formule);
	const shade = offer.shades.find((option) => option.id === query.teinte);
	const quantity =
		query.quantite === "2" &&
		(format ?? offer.formats[0]).duoPrice !== undefined
			? 2
			: query.quantite === "1"
				? 1
				: undefined;
	const second =
		quantity === 2 && shade && offer.presentation === "colorblends"
			? offer.shades.find((s) => s.id === query.teinte2)
			: undefined;
	return {
		format: format?.id,
		shade: shade?.id,
		quantity,
		secondShade: second?.id,
	};
}

// Le premier coloris est une simulation, même quand la cliente n’a rien choisi.
export function displayedSelection(
	offer: Product,
	choice: Partial<Selection>,
): Selection {
	return {
		format: choice.format ?? offer.formats[0].id,
		shade: choice.shade ?? offer.shades[0]?.id,
		quantity: choice.quantity ?? 1,
		secondShade: choice.quantity === 2 ? choice.secondShade : undefined,
	};
}

export function startingPrice(offer: Product) {
	return price(Math.min(...offer.formats.map((format) => format.price)));
}

export function price(amount: number) {
	return `${amount.toLocaleString("fr-FR")} FCFA`;
}
