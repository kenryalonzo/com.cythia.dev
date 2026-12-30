import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ShopLayout } from "@/components/boutique/ShopLayout";
import {
	productPath,
	productUrl,
	shopBreadcrumbs,
	shopPath,
} from "@/lib/boutique/links";
import { startingPrice } from "@/lib/boutique/model";
import { products } from "@/lib/boutique/products";
import { pageMetadata, shareImage } from "@/lib/metadata";
import { site } from "@/lib/site";

const description =
	"Découvrez les lentilles de couleur FreshLook et les produits de Cynthia Cosmétique à Douala. Consultez les prix et échangez avec Cynthia sur WhatsApp.";

export const metadata = pageMetadata({
	path: shopPath,
	title: "Boutique beauté à Douala",
	description,
	preview: shareImage(
		"boutique-freshlook",
		"La boutique Cynthia Cosmétique à Douala, la paire de lentilles en boîte et le kit complet",
	),
	keywords: [
		site.brand,
		"boutique beauté Douala",
		...products.map((product) => product.name),
	],
});

const graph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "CollectionPage",
			name: `Boutique · ${site.brand}`,
			description,
			url: new URL(shopPath, site.url).href,
			mainEntity: {
				"@type": "ItemList",
				numberOfItems: products.length,
				itemListElement: products.map((product, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: product.name,
					url: productUrl(product.slug),
					image: new URL(product.image, site.url).href,
				})),
			},
		},
		shopBreadcrumbs(),
	],
};

export default function Boutique() {
	return (
		<ShopLayout section="catalogue" graph={graph}>
			<div className="hero-paper">
				<div className="container-luxe pt-24 pb-16 sm:pt-32">
					<p className="eyebrow">
						{site.brand} · {site.city}
					</p>
					<h1 className="mt-3 font-display text-5xl sm:text-6xl">
						La boutique
					</h1>
					<ul className="mt-7 grid gap-12 sm:mt-10">
						{products.map((product, index) => (
							<li
								key={product.id}
								className="group relative grid items-center gap-6 rounded-3xl md:grid-cols-[42%_1fr] md:gap-[7%]"
							>
								<div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-cream-deep shadow-soft md:aspect-square lg:aspect-[6/5]">
									<Image
										src={product.image}
										alt=""
										fill
										priority={index === 0}
										sizes="(min-width:1280px) 504px, (min-width:768px) 42vw, 90vw"
										className="object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
									/>
								</div>
								<div className="max-w-lg">
									<h2
										id={`name-${product.id}`}
										className="text-3xl text-balance lg:text-5xl"
									>
										{product.name}
									</h2>
									<p className="mt-4 text-base text-slate-ink">
										{product.description}
									</p>
									<p className="mt-4 font-semibold text-royal">
										À partir de {startingPrice(product)}
									</p>
									<a
										href={productPath(product.slug)}
										aria-describedby={`name-${product.id}`}
										className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-gold px-6 text-sm font-semibold text-royal after:absolute after:inset-0 after:rounded-3xl group-hover:shadow-gold"
									>
										Découvrir{" "}
										{product.shades.length > 1
											? `les ${product.shades.length} teintes`
											: "le produit"}
										<ArrowUpRight aria-hidden="true" size={18} />
									</a>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</ShopLayout>
	);
}
