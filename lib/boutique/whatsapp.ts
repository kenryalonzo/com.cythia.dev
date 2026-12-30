import { selectionLink } from "./links";
import type { Product, Selection } from "./model";

// Un début de conversation. La cliente et Cynthia conviennent du prix et de la remise.
export function productMessage(offer: Product, choice: Partial<Selection>) {
	const pack = offer.formats.find((f) => f.id === choice.format);
	const shade = offer.shades.find((s) => s.id === choice.shade);
	const second =
		choice.quantity === 2 &&
		offer.shades.find((s) => s.id === choice.secondShade);
	const color = shade
		? ` en ${shade.label}${second && second !== shade ? ` et ${second.label}` : ""}`
		: "";
	let text: string;
	if (offer.presentation === "colorblends") {
		const kit = pack?.id === "kit";
		const product =
			choice.quantity === 2
				? kit
					? "deux kits complets"
					: "deux paires"
				: kit
					? "le kit complet"
					: pack
						? "une paire seule"
						: "les lentilles";
		text =
			choice.quantity || pack || shade
				? `Bonjour Madame, vos lentilles de couleur m’intéressent. Avez-vous ${product}${color} en stock ?`
				: "Bonjour Madame, vos lentilles de couleur m’intéressent. Quelles teintes avez-vous en ce moment ?";
	} else {
		const details = pack
			? ` · ${choice.quantity === 2 ? pack.duo : pack.title}`
			: "";
		text = `Bonjour Madame, ce produit m’intéresse. Est-il encore disponible ?\n${offer.name}${details}${color}`;
	}
	return `${text}\n\n${selectionLink(offer.slug, choice)}`;
}
