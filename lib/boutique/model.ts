export type Shade = { id: string; label: string; color: string };
export type Format = {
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
	addressRequired: boolean;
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
	followUp: string;
};

type LensFormat = Format & { duoPrice: number; duo: string };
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
export type Shop = { mode: "demo" | "live" | "whatsapp" };
export type Selection = {
	format: string;
	shade?: string;
	secondShade?: string;
	quantity: number;
};
export type Contact = { name: string; phone: string; address: string };
export type Purchase = Selection &
	Contact & {
		productId: string;
		delivery: string;
		requestId: string;
		version: string;
		mode: Shop["mode"];
		total: number;
		source?: string;
		campaign?: string;
	};

export const sampleContact: Contact = {
	name: "Cliente test",
	phone: "600 00 00 00",
	address: "Makepe, adresse test",
};
export const phonePattern = String.raw`(?:\+237|00237|237)?[ .\-]*[26](?:[ .\-]*[0-9]){8}`;

export type Query = Record<string, string | string[] | undefined>;

// Les paramètres publicitaires ne proposent que des choix du catalogue.
export function initialSelection(offer: Product, query: Query): Selection {
	const format =
		offer.formats.find((option) => option.id === query.formule) ??
		offer.formats[0];
	const shade =
		offer.shades.find((option) => option.id === query.teinte) ??
		offer.shades[0];
	const quantity =
		query.quantite === "2" && format.duoPrice !== undefined ? 2 : 1;
	const second =
		quantity === 2 && offer.presentation === "colorblends"
			? offer.shades.find((s) => s.id === query.teinte2)
			: undefined;
	return {
		format: format.id,
		shade: shade?.id,
		quantity,
		secondShade: second?.id,
	};
}

export function quote(
	offer: Product,
	selection: Selection & { delivery: string },
) {
	const { quantity, delivery, secondShade } = selection;
	const pack = offer.formats.find((format) => format.id === selection.format);
	const shade = offer.shades.find((s) => s.id === selection.shade);
	const other = offer.shades.find((s) => s.id === secondShade);
	const method = offer.fulfilment.find((option) => option.id === delivery);
	if (
		!pack ||
		!method ||
		(offer.shades.length ? !shade : selection.shade !== undefined) ||
		(quantity !== 1 && quantity !== 2) ||
		(secondShade !== undefined &&
			(offer.presentation !== "colorblends" || !other || quantity !== 2))
	)
		return null;
	const subtotal = quantity === 2 ? pack.duoPrice : pack.price;
	if (
		subtotal === undefined ||
		!Number.isSafeInteger(subtotal) ||
		subtotal <= 0
	)
		return null;
	return {
		productId: offer.id,
		productSlug: offer.slug,
		version: offer.version,
		formatId: pack.id,
		shadeIds: shade
			? [shade.id, ...(quantity === 2 ? [other?.id ?? shade.id] : [])]
			: [],
		product: offer.name,
		pack: pack.title,
		shade: shade
			? other && other !== shade
				? `${shade.label} et ${other.label}`
				: shade.label
			: "",
		quantity,
		subtotal,
		delivery: method.title,
		fee: method.fee,
		estimated: method.estimated,
		total: subtotal + method.fee,
		payment: method.payment,
		followUp: offer.followUp,
		info: method.info,
		addressRequired: method.addressRequired,
	};
}

export type Receipt = NonNullable<ReturnType<typeof quote>> & {
	reference: string;
	demo: boolean;
};
export const states = ["À traiter", "Confirmée", "Remise", "Annulée"] as const;
export type OrderState = (typeof states)[number];
export type AlertStatus = "acceptée" | "échec" | "non configurée";
export type Alerts = { whatsapp: AlertStatus; email: AlertStatus };
export type OrderRecord = Receipt &
	Contact & {
		created: string;
		state: OrderState;
		source: string;
		campaign: string;
		alerts?: Alerts;
	};
