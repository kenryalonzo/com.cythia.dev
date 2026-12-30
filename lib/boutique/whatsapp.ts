import { pathForProduct, site } from "../site";
import { price } from "../treatments";
import type { Contact, Receipt } from "./model";

export function orderMessage(order: Receipt, contact: Contact) {
	const line = (text: string) => text.trim().replace(/\s+/g, " ");
	return [
		"Bonjour Cynthia, je souhaite confirmer cette commande.",
		"",
		`Réf. ${order.reference} · ${order.productId}`,
		order.product,
		`${order.quantity} × ${order.pack}${order.shade ? ` · ${order.shade}` : ""} — ${price(order.subtotal)}`,
		`${order.delivery} · ${order.fee ? price(order.fee) : "sans frais"}`,
		`*Total${order.estimated ? " estimé" : ""} · ${price(order.total)}*`,
		order.payment,
		"",
		line(contact.name),
		line(contact.phone),
		...(order.addressRequired ? [line(contact.address)] : []),
		"",
		"Pouvez-vous me confirmer la disponibilité, le montant et le délai ? Merci.",
		site.url + pathForProduct(order.productSlug),
	].join("\n");
}

// Une référence de conversation, sans compter un achat ou une réception.
export function conversationReference() {
	const bytes = crypto.getRandomValues(new Uint8Array(6));
	return `WA-${Array.from(bytes, (n) => n.toString(16).padStart(2, "0"))
		.join("")
		.toUpperCase()}`;
}
