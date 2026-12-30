import { timingSafeEqual } from "node:crypto";
import { getShop } from "@/lib/boutique/catalogue";
import { body, failure, json } from "@/lib/boutique/http";
import { states } from "@/lib/boutique/model";
import { recentOrders, setOrderState } from "@/lib/boutique/orders";

export const runtime = "nodejs";
function authorized(request: Request) {
	const secret = process.env.CYNTHIA_GESTION_CLE;
	if (!secret || secret.length < 32) return false;
	const expected = Buffer.from(`Bearer ${secret}`);
	const actual = Buffer.from(request.headers.get("authorization") ?? "");
	return actual.length === expected.length && timingSafeEqual(expected, actual);
}

async function manage(request: Request) {
	if (!authorized(request)) return failure("Accès refusé.", 401);
	const shop = getShop();
	if (!shop || shop.mode === "whatsapp" || !process.env.CYNTHIA_COMMANDES_DIR)
		return failure("Suivi indisponible.", 503);
	try {
		if (request.method === "GET") {
			const page = Number(new URL(request.url).searchParams.get("page") ?? "0");
			if (!Number.isSafeInteger(page) || page < 0 || page > 1000000)
				return failure("Page inconnue.", 400);
			return json({
				demo: shop.mode === "demo",
				orders: recentOrders(shop.mode, page),
			});
		}
		const change = await body(request);
		if (
			!change ||
			!states.includes(change.state) ||
			typeof change.reference !== "string"
		)
			return failure("Modification invalide.", 422);
		if (!setOrderState(shop.mode, change.reference, change.state))
			return failure("Commande introuvable.", 404);
		return json({ ok: true });
	} catch {
		return failure("Suivi indisponible.", 503);
	}
}

export const GET = manage;
export const PATCH = manage;
