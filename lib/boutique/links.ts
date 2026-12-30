import { site } from "@/lib/site";
import type { Product, Selection } from "./model";

export const shopPath = site.shopPath;

export function productPath(slug: string) {
	return `/produits/${encodeURIComponent(slug)}`;
}

export function productUrl(slug: string) {
	return new URL(productPath(slug), site.url).href;
}

// Partir de l’URL canonique pour exclure les identifiants de clic et les coordonnées.
export function selectionLink(slug: string, selection: Partial<Selection>) {
	const link = new URL(productUrl(slug));
	if (selection.format) link.searchParams.set("formule", selection.format);
	if (selection.quantity)
		link.searchParams.set("quantite", String(selection.quantity));
	if (selection.shade) link.searchParams.set("teinte", selection.shade);
	if (selection.quantity === 2 && selection.secondShade)
		link.searchParams.set("teinte2", selection.secondShade);
	return link.href;
}

export function shopBreadcrumbs(product?: Product) {
	const pages = [
		{ name: "Accueil", item: new URL("/", site.url).href },
		{ name: "Boutique", item: new URL(shopPath, site.url).href },
	];
	if (product)
		pages.push({ name: product.name, item: productUrl(product.slug) });
	return {
		"@type": "BreadcrumbList",
		itemListElement: pages.map((page, index) => ({
			"@type": "ListItem",
			position: index + 1,
			...page,
		})),
	};
}
