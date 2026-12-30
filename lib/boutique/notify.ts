import { site } from "../site";
import { price } from "../treatments";
import type { AlertStatus, Alerts, Receipt } from "./model";

async function accepted(send: () => Promise<Response>): Promise<AlertStatus> {
	try {
		const response = await send();
		if (!response.ok) return "échec";
		const data = await response.json();
		return (data.id || data.sid) &&
			!["failed", "undelivered"].includes(data.status)
			? "acceptée"
			: "échec";
	} catch {
		return "échec";
	}
}

// Seuls les destinataires de l’institut sont utilisés. Le nom et l’adresse
// de la cliente restent dans le suivi privé. Aucune relance automatique.
export async function notifyTeam(
	order: Receipt,
	phone: string,
	env: Record<string, string | undefined> = process.env,
	send: typeof fetch = fetch,
): Promise<Alerts> {
	const disabled = "non configurée" as const;
	if (order.demo || env.CYNTHIA_BOUTIQUE !== "ouverte")
		return { whatsapp: disabled, email: disabled };
	const {
		TWILIO_ACCOUNT_SID: sid,
		TWILIO_AUTH_TOKEN: token,
		CYNTHIA_WHATSAPP_FROM: sender,
		CYNTHIA_WHATSAPP_TEMPLATE: template,
		RESEND_API_KEY: apiKey,
		CYNTHIA_EMAIL_FROM: from,
	} = env;
	const item = `${order.product} · ${order.quantity} × ${order.pack}${order.shade ? ` · ${order.shade}` : ""}`;
	const amount = `${order.delivery} · ${order.estimated ? "environ " : ""}${price(order.total)}`;
	const [whatsapp, email] = await Promise.all([
		sid && token && sender && sender !== site.phoneRaw && template
			? accepted(() =>
					send(
						`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`,
						{
							method: "POST",
							redirect: "error",
							signal: AbortSignal.timeout(5000),
							headers: {
								Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
								"Content-Type": "application/x-www-form-urlencoded",
							},
							body: new URLSearchParams({
								From: `whatsapp:${sender}`,
								To: `whatsapp:${site.phoneRaw}`,
								ContentSid: template,
								ContentVariables: JSON.stringify({
									"1": order.reference,
									"2": item,
									"3": amount,
									"4": phone,
								}),
							}),
						},
					),
				)
			: disabled,
		apiKey && from
			? accepted(() =>
					send("https://api.resend.com/emails", {
						method: "POST",
						redirect: "error",
						signal: AbortSignal.timeout(5000),
						headers: {
							Authorization: `Bearer ${apiKey}`,
							"Content-Type": "application/json",
							"Idempotency-Key": `commande-${order.reference}`,
						},
						body: JSON.stringify({
							from,
							to: [site.email],
							subject: `Commande ${order.reference} à vérifier`,
							text: [
								item,
								amount,
								order.payment,
								`Rappeler le ${phone} pour confirmer le stock et la remise.`,
								`Suivi privé · ${site.url}/gestion/commandes`,
							].join("\n"),
						}),
					}),
				)
			: disabled,
	]);
	return { whatsapp, email };
}
