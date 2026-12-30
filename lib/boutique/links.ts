import { pathForProduct, site } from "../site";
import type { Selection } from "./model";

// Partir de l’URL canonique pour exclure les identifiants de clic et les coordonnées.
export function selectionLink(slug: string, selection: Selection) {
	const link = new URL(pathForProduct(slug), site.url);
	link.searchParams.set("formule", selection.format);
	link.searchParams.set("quantite", String(selection.quantity));
	if (selection.shade) link.searchParams.set("teinte", selection.shade);
	if (selection.quantity === 2 && selection.secondShade)
		link.searchParams.set("teinte2", selection.secondShade);
	return link.href;
}
