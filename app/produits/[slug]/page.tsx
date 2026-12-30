import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LensDetails, lensFaqs } from "@/components/boutique/LensDetails";
import { Lenses } from "@/components/boutique/Lenses";
import { ShopControls } from "@/components/boutique/ShopControls";
import { ShopLayout } from "@/components/boutique/ShopLayout";
import { StandardProduct } from "@/components/boutique/StandardProduct";
import {
	productUrl,
	selectionLink,
	shopBreadcrumbs,
} from "@/lib/boutique/links";
import {
	type Product,
	price,
	type Query,
	requestedSelection,
	startingPrice,
} from "@/lib/boutique/model";
import { findProductBySlug } from "@/lib/boutique/products";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

type Props = {
	params: Promise<{ slug: string }>;
	searchParams: Promise<Query>;
};

async function productFrom(params: Props["params"]) {
	const { slug } = await params;
	return findProductBySlug(slug) ?? notFound();
}

export async function generateMetadata({
	params,
	searchParams,
}: Props): Promise<Metadata> {
	const offer = await productFrom(params);
	const choice = requestedSelection(offer, await searchParams);
	const format =
		offer.formats.find((item) => item.id === choice.format) ??
		(choice.quantity ? offer.formats[0] : undefined);
	const duo = choice.quantity === 2 && format?.duoPrice !== undefined;
	const preview =
		(duo ? format.duoPreview : undefined) ?? format?.preview ?? offer.preview;
	const shades = [choice.shade, choice.secondShade]
		.map((id) => offer.shades.find((shade) => shade.id === id)?.label)
		.filter(Boolean)
		.join(" et ");
	let details = `Dès ${startingPrice(offer)}`;
	if (duo) details = `${format.duo} · ${price(format.duoPrice)}`;
	else if (format) details = `${format.unit} · ${price(format.price)}`;
	return {
		...pageMetadata({
			path: productUrl(offer.slug),
			title: offer.metaTitle,
			description: offer.description,
			keywords: [
				site.brand,
				offer.name,
				offer.metaTitle,
				...offer.formats.map((format) => format.title),
			],
			preview,
			social: {
				// Chaque sélection a son propre aperçu, sans paramètres publicitaires.
				url: selectionLink(offer.slug, choice),
				title: `${offer.name} · ${details}`,
				description: [shades, format?.contents ?? offer.description]
					.filter(Boolean)
					.join(" · "),
			},
		}),
		referrer: "no-referrer",
	};
}

function productSchema(offer: Product) {
	const url = productUrl(offer.slug);
	return {
		"@type": "Product",
		"@id": `${url}#produit`,
		url,
		sku: offer.id,
		name: offer.name,
		brand: { "@type": "Brand", name: offer.brand },
		description: offer.description,
		image: (offer.presentation === "colorblends"
			? [offer.image, offer.visuals.kit, offer.visuals.simple]
			: [offer.image]
		).map((path) => new URL(path, site.url).href),
		color: offer.shades.length ? offer.shades.map((s) => s.label) : undefined,
		offers: offer.formats.flatMap((format) =>
			[format.price, format.duoPrice].flatMap((amount, index) =>
				amount === undefined
					? []
					: [
							{
								"@type": "Offer",
								name: `${format.title} · ${index ? format.duo : format.unit}`,
								description: format.contents,
								eligibleQuantity: {
									"@type": "QuantitativeValue",
									value: index + 1,
								},
								price: amount,
								priceCurrency: "XAF",
								url: selectionLink(offer.slug, {
									format: format.id,
									quantity: index + 1,
								}),
								seller: {
									"@id": `${site.url}/#organisation`,
								},
							},
						],
			),
		),
	};
}

export default async function ProductPage({ params, searchParams }: Props) {
	const offer = await productFrom(params);
	const initial = requestedSelection(offer, await searchParams);
	const lenses = offer.presentation === "colorblends";
	const graph = {
		"@context": "https://schema.org",
		"@graph": [
			productSchema(offer),
			shopBreadcrumbs(offer),
			...(lenses
				? [
						{
							"@type": "FAQPage",
							mainEntity: lensFaqs(offer).map(({ question, answer }) => ({
								"@type": "Question",
								name: question,
								acceptedAnswer: { "@type": "Answer", text: answer },
							})),
						},
					]
				: []),
		],
	};
	return (
		<ShopLayout section="produit" graph={graph}>
			<ShopControls key={JSON.stringify([offer.id, initial])}>
				{lenses ? (
					<Lenses offer={offer} initial={initial} />
				) : (
					<StandardProduct offer={offer} initial={initial} />
				)}
			</ShopControls>
			{lenses && <LensDetails offer={offer} />}
		</ShopLayout>
	);
}
