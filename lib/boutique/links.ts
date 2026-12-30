import type { Selection } from "./model";

export const productOrigin = "https://www.cynthiacosmetique.com";
export function productUrl(slug: string) {
	return new URL(`/produits/${encodeURIComponent(slug)}`, productOrigin).href;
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
