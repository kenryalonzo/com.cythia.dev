import { after } from "next/server";
import { getShop } from "@/lib/boutique/catalogue";
import { body, failure, json } from "@/lib/boutique/http";
import {
	type Purchase,
	phonePattern,
	quote,
	sampleContact,
} from "@/lib/boutique/model";
import { notifyTeam } from "@/lib/boutique/notify";
import {
	DuplicateOrder,
	recordAlerts,
	storeOrder,
	TooManyOrders,
} from "@/lib/boutique/orders";
import { findProductById } from "@/lib/boutique/products";

export const runtime = "nodejs";

function text(value: unknown, max: number) {
	if (typeof value !== "string") return "";
	const content = value.trim().replace(/\s+/g, " ");
	return content.length <= max ? content : "";
}

function tag(value: unknown) {
	const result = text(value, 64);
	return /^[\w. -]+$/.test(result) ? result : "";
}

export async function POST(request: Request) {
	const shop = getShop();
	if (!shop || shop.mode === "whatsapp")
		return failure("Les commandes sont fermées pour le moment.", 503);
	const input: Purchase | null = await body(request);
	if (
		!input ||
		typeof input.requestId !== "string" ||
		!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
			input.requestId,
		)
	)
		return failure("Demande invalide. Rouvrez la fiche produit.", 400);
	const offer = findProductById(input.productId);
	if (!offer) return failure("Produit introuvable.", 422);
	const summary = quote(offer, input);
	if (!summary)
		return failure(
			"Vérifiez la formule, les teintes, la quantité et le mode de remise.",
			422,
		);
	if (
		input.version !== offer.version ||
		input.mode !== shop.mode ||
		input.total !== summary.total
	) {
		return failure(
			"La fiche a changé. Actualisez la page pour vérifier le tarif avant de commander.",
			409,
		);
	}
	const name = text(input.name, 80);
	const phone = text(input.phone, 24);
	const address = summary.addressRequired ? text(input.address, 180) : "";
	if (
		name.length < 2 ||
		!new RegExp(`^${phonePattern}$`).test(phone) ||
		(summary.addressRequired && address.length < 4)
	) {
		return failure(
			"Vérifiez votre nom, votre numéro camerounais et le lieu de livraison.",
			422,
		);
	}
	const demo = shop.mode === "demo";
	try {
		const normalized = demo
			? sampleContact.phone
			: `+237${phone.replace(/\D/g, "").slice(-9)}`;
		const { receipt, created } = storeOrder(
			input.requestId,
			{
				...summary,
				demo,
			},
			{
				name: demo ? sampleContact.name : name,
				phone: normalized,
				address:
					demo && summary.addressRequired ? sampleContact.address : address,
				source: tag(input.source),
				campaign: tag(input.campaign),
			},
		);
		if (created && !demo) {
			after(async () => {
				const alerts = await notifyTeam(receipt, normalized);
				recordAlerts(receipt.reference, alerts);
			});
		}
		return json(receipt, 201);
	} catch (error) {
		if (error instanceof DuplicateOrder)
			return failure(
				"Cette demande a déjà été traitée avec d’autres choix. Contactez l’institut avant de réessayer.",
				409,
			);
		if (error instanceof TooManyOrders)
			return failure(
				"Plusieurs commandes sont déjà en cours. Merci d’appeler l’institut.",
				429,
			);
		return failure(
			"Impossible de vérifier l’enregistrement. Réessayez avec le même formulaire ou appelez l’institut.",
			503,
		);
	}
}
