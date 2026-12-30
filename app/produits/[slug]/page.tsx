import { Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LensDetails, lensFaqs } from "@/components/boutique/LensDetails";
import { Lenses } from "@/components/boutique/Lenses";
import { ShopControls } from "@/components/boutique/ShopControls";
import { StandardProduct } from "@/components/boutique/StandardProduct";
import { productOrigin, productUrl, selectionLink } from "@/lib/boutique/links";
import {
	type Product,
	type Query,
	requestedSelection,
} from "@/lib/boutique/model";
import { findProductBySlug } from "@/lib/boutique/products";
import { navLinks, site } from "@/lib/site";
import "./produit.css";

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
	const url = productUrl(offer.slug);
	const choice = requestedSelection(offer, await searchParams);
	const format = offer.formats.find((item) => item.id === choice.format);
	const preview = format?.preview ?? offer.preview;
	const images = preview
		? [
				{
					...preview,
					url: new URL(preview.url, productOrigin).href,
					type: "image/jpeg",
				},
			]
		: [{ url: new URL(offer.image, productOrigin).href, alt: offer.name }];
	const title = format?.preview
		? `${offer.name} · ${format.title}`
		: offer.name;
	return {
		title: offer.metaTitle,
		description: offer.description,
		alternates: { canonical: url },
		referrer: "no-referrer",
		openGraph: {
			title,
			url,
			type: "website",
			locale: "fr_CM",
			siteName: site.brand,
			description: `${site.brand} · ${site.city}. Échangez avec Cynthia sur WhatsApp.`,
			images,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description: offer.description,
			images,
		},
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
		).map((path) => new URL(path, productOrigin).href),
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
								url: selectionLink(offer.slug, {
									format: format.id,
									quantity: index + 1,
								}),
								seller: {
									"@id": "https://cynthiacosmetique.com/#organisation",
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
		<div className="product-page">
			<a
				href="#produit"
				className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-ivory focus:p-3"
			>
				Aller au produit
			</a>
			<header className="absolute inset-x-0 top-0 z-20">
				<div className="container-luxe flex h-18 items-center justify-between gap-4 lg:h-22">
					<a
						href="/"
						className="relative block h-14 w-21 overflow-hidden rounded-xl lg:h-16 lg:w-25"
						aria-label="Cynthia Cosmétique, accueil"
					>
						<Image
							alt=""
							src="/cynthia-logo.svg"
							unoptimized
							fill
							className="scale-[1.51] object-cover object-[center_43%]"
						/>
					</a>
					<nav
						className="hidden items-center gap-10 text-xs font-medium uppercase tracking-[0.08em] text-royal lg:flex"
						aria-label="Navigation principale"
					>
						{navLinks.map((item) => (
							<a
								key={item.href}
								href={item.href}
								className="py-3 hover:underline hover:underline-offset-8"
							>
								{item.label}
							</a>
						))}
					</nav>
					<a
						href={`tel:${site.phoneRaw}`}
						className="inline-flex min-h-11 items-center gap-2 rounded-full border border-royal/50 px-5 text-xs font-semibold uppercase tracking-[0.06em] text-royal hover:bg-gold-soft"
					>
						<Phone aria-hidden="true" size={16} /> Appeler
						<span className="sr-only"> l’institut</span>
					</a>
				</div>
			</header>
			<main id="produit" tabIndex={-1}>
				<ShopControls key={JSON.stringify([offer.id, initial])}>
					{lenses ? (
						<Lenses offer={offer} initial={initial} />
					) : (
						<StandardProduct offer={offer} initial={initial} />
					)}
				</ShopControls>
				{lenses && <LensDetails offer={offer} />}
			</main>
			<footer className="container-luxe flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-royal">
				<a href="/" className="text-link">
					Cynthia Cosmétique
				</a>
				<p>
					{site.address}, {site.city}
				</p>
				<a href={`tel:${site.phoneRaw}`} className="py-3 font-semibold">
					{site.phone}
				</a>
			</footer>
			<script
				type="application/ld+json"
				/* biome-ignore lint/security/noDangerouslySetInnerHtml: JSON du catalogue, balises échappées */
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(graph).replaceAll("<", "\\u003c"),
				}}
			/>
		</div>
	);
}
