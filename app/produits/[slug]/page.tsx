import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LensDetails, lensFaqs } from "@/components/boutique/LensDetails";
import { Lenses } from "@/components/boutique/Lenses";
import { ShopControls } from "@/components/boutique/ShopControls";
import { StandardProduct } from "@/components/boutique/StandardProduct";
import { PageSchema } from "@/components/PageSchema";
import { availableForSale, getShop } from "@/lib/boutique/catalogue";
import {
	initialSelection,
	type Product,
	type Query,
} from "@/lib/boutique/model";
import { findProductBySlug } from "@/lib/boutique/products";
import { metadataForPath, salon } from "@/lib/seo";
import { pathForProduct, productPath, site } from "@/lib/site";

type Props = {
	params: Promise<{ slug: string }>;
	searchParams: Promise<Query>;
};

async function productFrom(params: Props["params"]) {
	const { slug } = await params;
	return findProductBySlug(slug) ?? notFound();
}

function pageInfo(offer: Product) {
	return {
		path: pathForProduct(offer.slug),
		title: offer.metaTitle,
		description: offer.description,
		label: offer.presentation === "colorblends" ? "Boutique" : offer.name,
	};
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const offer = await productFrom(params);
	const page = pageInfo(offer);
	const meta = metadataForPath(page.path, page);
	const images = [{ url: offer.image, alt: offer.name }];
	return {
		...meta,
		referrer: "no-referrer",
		...(!availableForSale() && { robots: { index: false, follow: true } }),
		openGraph: { ...meta.openGraph, images },
		twitter: { ...meta.twitter, images },
	};
}

function productSchema(offer: Product) {
	const url = site.url + pathForProduct(offer.slug);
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
								eligibleQuantity: {
									"@type": "QuantitativeValue",
									value: index + 1,
								},
								price: amount,
								priceCurrency: "XAF",
								url,
								seller: { "@id": salon["@id"] },
							},
						],
			),
		),
	};
}

export default async function ProductPage({ params, searchParams }: Props) {
	const offer = await productFrom(params);
	const shop = getShop();
	const initial = initialSelection(offer, await searchParams);
	const lenses = offer.presentation === "colorblends";
	return (
		<>
			<ShopControls key={offer.id}>
				{lenses ? (
					<Lenses key={offer.id} offer={offer} shop={shop} initial={initial} />
				) : (
					<StandardProduct
						key={offer.id}
						shop={shop}
						offer={offer}
						initial={initial}
					/>
				)}
			</ShopControls>
			{lenses && <LensDetails offer={offer} />}
			<PageSchema
				route={productPath}
				item={pageInfo(offer)}
				mainEntity={availableForSale() ? productSchema(offer) : undefined}
				faqs={lenses ? lensFaqs(offer) : undefined}
			/>
		</>
	);
}
