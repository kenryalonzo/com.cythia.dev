import type { Shop } from "./model";

// Par défaut, la commande se fait dans WhatsApp, sans collecte sur le serveur.
export function getShop(): Shop | null {
	const mode = process.env.CYNTHIA_BOUTIQUE;
	if (!mode || mode === "whatsapp") return { mode: "whatsapp" };
	if (mode === "demo") return { mode: "demo" };
	if (
		mode === "ouverte" &&
		process.env.CYNTHIA_COMMANDES_DIR &&
		(process.env.CYNTHIA_GESTION_CLE?.length ?? 0) >= 32
	)
		return { mode: "live" };
	return null;
}
export function availableForSale() {
	const shop = getShop();
	return shop !== null && shop.mode !== "demo";
}
