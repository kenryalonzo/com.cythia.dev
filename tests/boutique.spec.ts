import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { lenses as offer } from "../lib/boutique/lenses";
import {
	initialSelection,
	type Product,
	quote,
	sampleContact,
} from "../lib/boutique/model";
import { notifyTeam } from "../lib/boutique/notify";
import { products } from "../lib/boutique/products";
import { productPath, site } from "../lib/site";
import { checkA11y } from "./accessibility";

const buy = "/api/commandes";
const staff = "/api/gestion/commandes";

test("Connexion lente, les choix restent bloqués jusqu’à l’activation de la commande", async ({
	page,
}) => {
	let resume = () => {};
	const pending = new Promise<void>((resolve) => {
		resume = resolve;
	});
	await page.route("**/_next/static/**/*.js", async (route) => {
		await pending;
		await route.continue();
	});
	try {
		await page.goto(`${productPath}?formule=kit&quantite=2`, {
			waitUntil: "commit",
		});
		await expect(
			page.getByRole("button", { name: /Chargement/ }),
		).toBeDisabled();
		await expect(
			page.getByLabel("Choisir une teinte par son nom"),
		).toBeDisabled();
		await expect(page.getByText("Chargement…")).toBeVisible();
	} finally {
		resume();
	}
	const button = page.getByRole("button", { name: /Passer commande/ });
	await expect(button).toBeEnabled();
	await expect(button).toContainText("12 000 FCFA");
	await page.getByLabel("Choisir une teinte par son nom").selectOption("green");
	await button.click();
	await expect(page.getByRole("dialog")).toContainText("Green");
});

test("Achat depuis une publicité, sans redirection ni données personnelles en démo", async ({
	page,
}) => {
	await page.goto(
		`${productPath}?utm_source=facebook&utm_campaign=janvier&fbclid=a_exclure`,
	);
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
		"content",
		/noindex/,
	);
	await expect(
		page.locator('script[type="application/ld+json"]'),
	).not.toContainText('"Offer"');
	const photo = page.getByRole("button", {
		name: "Agrandir le visuel des lentilles",
	});
	await photo.click();
	await expect(
		page.getByRole("dialog", { name: "Visuel agrandi" }),
	).toBeVisible();
	const preview = page.getByRole("dialog", { name: "Visuel agrandi" });
	await preview.getByRole("button", { name: "Teinte suivante" }).click();
	await expect(preview).toContainText("Simulation · Brown");
	await preview.getByRole("button", { name: "Teinte précédente" }).click();
	await expect(preview).toContainText("Simulation · Honey");
	await checkA11y(page);
	await page.keyboard.press("Escape");
	await expect(photo).toBeFocused();
	await expect(
		page.getByRole("radio", { name: "Honey", exact: true }),
	).toBeChecked();
	await page.locator('label[title="Green"]').click();
	await expect(
		page
			.getByRole("button", { name: /Agrandir le visuel/ })
			.getByText("Simulation · Green"),
	).toBeVisible();
	await page.getByText("Kit complet", { exact: true }).click();
	await expect(
		page.getByRole("button", { name: "Coffret", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await page.getByText(/2 kits ·/).click();
	await page.getByLabel("Teinte de la deuxième paire").selectOption("brown");
	await expect(
		page.locator("button").getByText("Simulation · Brown"),
	).toBeVisible();
	const open = page.getByRole("button", { name: /Passer commande/ });
	await expect(open).toContainText("12 000 FCFA");
	await open.click();
	const dialog = page.getByRole("dialog", { name: "Votre commande" });
	await expect(dialog).toBeVisible();
	await expect(dialog).toContainText("Green et Brown");
	await expect(dialog).toContainText("13 000 FCFA");
	await checkA11y(page);
	const address = dialog.getByLabel(/lieu de livraison/i);
	await expect(address).toBeVisible();
	await dialog.getByLabel("Mode de remise").selectOption("retrait");
	await expect(address).toHaveCount(0);
	await expect(dialog.locator("dd").last()).toHaveText("12 000 FCFA");
	const phone = dialog.getByLabel("Téléphone au Cameroun");
	const submit = dialog.getByRole("button", { name: "Simuler la commande" });
	await phone.fill("123");
	await submit.click();
	await expect(phone).toBeFocused();
	await phone.fill("+237 699 99 99 99");
	await dialog.getByLabel("Nom complet").fill("Exemple confidentiel");
	const incoming = page.waitForRequest((request) =>
		request.url().endsWith(buy),
	);
	await submit.click();
	const query = (await incoming).postDataJSON();
	expect(query).toMatchObject({
		source: "facebook",
		campaign: "janvier",
		shade: "green",
		secondShade: "brown",
		format: "kit",
		quantity: 2,
		total: 12000,
		delivery: "retrait",
		name: sampleContact.name,
		phone: sampleContact.phone,
		address: "",
	});
	expect(JSON.stringify(query)).not.toContain("a_exclure");
	await expect(
		page.getByRole("heading", { name: "Commande simulée" }),
	).toBeVisible();
	await expect(page.getByRole("dialog")).toContainText("ESSAI-");
	await checkA11y(page);
	await page.keyboard.press("Escape");
	await expect(open).toBeFocused();
	await expect(page).toHaveURL(/produits\/lentilles\?/);
});

test("Une coupure ne produit ni faux succès ni double commande", async ({
	page,
}) => {
	await page.goto(productPath);
	const ids: string[] = [];
	await page.route("**/api/commandes", async (route) => {
		ids.push(route.request().postDataJSON().requestId);
		if (ids.length === 1) {
			await route.fetch();
			return route.abort();
		}
		return route.continue();
	});
	await page.getByRole("button", { name: /Passer commande/ }).click();
	const submit = page.getByRole("button", { name: "Simuler la commande" });
	await submit.click();
	await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
		"interrompue",
	);
	await expect(page.getByText("Commande simulée")).toHaveCount(0);
	await submit.click();
	await expect(page.getByText("Commande simulée")).toBeVisible();
	expect(ids).toHaveLength(2);
	expect(ids[0]).toBe(ids[1]);
});

test("Contrôle du montant, enregistrement unique et suivi réservé à l’équipe", async ({
	request,
	page,
}) => {
	const data = {
		...sampleContact,
		requestId: randomUUID(),
		mode: "demo",
		version: offer.version,
		productId: offer.id,
		format: "kit",
		quantity: 2,
		shade: "honey",
		delivery: "douala",
		total: 13000,
	};
	for (const [invalid, status] of [
		[{ total: 1 }, 409],
		[{ productId: "inconnu" }, 422],
		[{ shade: "absente" }, 422],
		[{ quantity: -1 }, 422],
		[{ quantity: 3 }, 422],
		[{ format: "special" }, 422],
		[{ secondShade: "typo" }, 422],
		[{ quantity: 1, secondShade: "gray" }, 422],
		[{ format: "simple" }, 409],
		[{ version: "apercu-1" }, 409],
		[{ phone: "1234" }, 422],
		[{ address: " " }, 422],
		[{ mode: "live" }, 409],
	] as const) {
		expect(
			(await request.post(buy, { data: { ...data, ...invalid } })).status(),
		).toBe(status);
	}
	expect((await request.get(staff)).status()).toBe(401);
	expect(
		(await request.patch(staff, { data: { state: "Remise" } })).status(),
	).toBe(401);
	const [a, b] = await Promise.all([
		request.post(buy, { data }),
		request.post(buy, { data }),
	]);
	expect(a.status()).toBe(201);
	const receipt = await a.json();
	expect(await b.json()).toEqual(receipt);
	expect(receipt).toMatchObject({
		demo: true,
		total: 13000,
		fee: 1000,
		subtotal: 12000,
	});
	expect(receipt.phone).toBeUndefined();
	expect(
		(await request.post(buy, { data: { ...data, shade: "blue" } })).status(),
	).toBe(409);
	await page.goto("/gestion/commandes");
	await expect(page.locator("article")).toHaveCount(0);
	await page
		.getByLabel("Clé d’accès de l’institut")
		.fill(process.env.CYNTHIA_TEST_KEY ?? "");
	await page.getByRole("button", { name: "Voir les commandes" }).click();
	const line = page.locator("article").filter({ hasText: receipt.reference });
	await expect(line).toHaveCount(1);
	await expect(line).toContainText("À traiter");
	await line.getByLabel("Statut").selectOption("Confirmée");
	await expect(line.getByLabel("Statut")).toBeEnabled();
	await page.getByRole("button", { name: "Actualiser" }).click();
	await expect(line.getByLabel("Statut")).toHaveValue("Confirmée");
	await page.getByRole("button", { name: "Déconnexion" }).click();
	await expect(page.locator("article")).toHaveCount(0);
});

test("Le catalogue fermé donne les prix et refuse les commandes", async ({
	page,
	request,
}) => {
	const origin = "http://127.0.0.1:3215";
	await page.goto(origin + productPath);
	await expect(page.locator("h1")).toContainText("Lentilles");
	await expect(page.locator("main")).toContainText("3 000 FCFA");
	await expect(
		page.getByRole("link", { name: /Vérifier la disponibilité/ }),
	).toHaveAttribute("href", /wa.me\/237696565756/);
	await expect(
		page.getByRole("button", { name: /Passer commande/ }),
	).toHaveCount(0);
	await expect(
		page.locator('script[type="application/ld+json"]'),
	).not.toContainText('"Offer"');
	expect((await request.post(origin + buy, { data: {} })).status()).toBe(503);
	await checkA11y(page);
});

test("Les 12 teintes et les 4 prix sont disponibles au clavier", async ({
	page,
	isMobile,
}) => {
	const portraits: string[] = [];
	page.on("request", (req) => {
		const url = req.url();
		if (url.includes("lentilles-portrait-") && !/[?&]w=(48|80|128)&/.test(url))
			portraits.push(url);
	});
	await page.goto(productPath);
	await page
		.locator("button picture img")
		.first()
		.evaluate((img: HTMLImageElement) => img.decode());
	expect(portraits).toHaveLength(1);
	expect(portraits[0].includes("portrait-mobile")).toBe(isMobile);
	const shades = page.locator('input[name="teinte"]');
	await expect(shades).toHaveCount(12);
	await shades.first().focus();
	for (const shade of offer.shades) {
		await expect(
			page.getByRole("radio", { name: shade.label, exact: true }),
		).toBeChecked();
		await expect(
			page.locator("button").getByText(`Simulation · ${shade.label}`),
		).toBeVisible();
		await page.keyboard.press("ArrowRight");
	}
	const button = page.getByRole("button", { name: /Passer commande/ });
	await expect(button).toContainText("3 000 FCFA");
	await page.getByText(/2 paires ·/).click();
	await expect(button).toContainText("5 000 FCFA");
	await page.getByText("Kit complet", { exact: true }).click();
	await expect(button).toContainText("12 000 FCFA");
	await page.getByText("1 kit", { exact: true }).click();
	await expect(button).toContainText("6 500 FCFA");
	await expect(page.getByLabel("Teinte de la deuxième paire")).toHaveCount(0);
	await button.click();
	await expect(page.getByRole("dialog")).toContainText("7 500 FCFA");
	await expect(page.getByRole("dialog")).toContainText("lundi");
});

test("Le serveur recalcule les 4 offres avec livraison ou retrait", async ({
	request,
}) => {
	for (const [format, quantity, subtotal] of [
		["simple", 1, 3000],
		["simple", 2, 5000],
		["kit", 1, 6500],
		["kit", 2, 12000],
	] as const) {
		for (const [delivery, fee] of [
			["douala", 1000],
			["retrait", 0],
		] as const) {
			const data = {
				...sampleContact,
				requestId: randomUUID(),
				mode: "demo",
				version: offer.version,
				productId: offer.id,
				format,
				quantity,
				shade: "pure-hazel",
				delivery,
				total: subtotal + fee,
			};
			const response = await request.post(buy, { data });
			expect(response.status()).toBe(201);
			expect(await response.json()).toMatchObject({
				fee,
				subtotal,
				total: subtotal + fee,
				estimated: fee > 0,
			});
		}
	}
});

test("Les deux alertes utilisent les destinataires de l’institut, uniquement hors démo", async () => {
	const phone = "+237600000000";
	const summary = quote(offer, {
		format: "simple",
		quantity: 2,
		shade: "green",
		delivery: "douala",
	});
	if (!summary) throw new Error("Devis manquant");
	const receipt = { ...summary, reference: "CC-TEST", demo: false };
	const settings = {
		CYNTHIA_BOUTIQUE: "ouverte",
		TWILIO_ACCOUNT_SID: "ACtest",
		TWILIO_AUTH_TOKEN: "token",
		CYNTHIA_WHATSAPP_FROM: "+10000000000",
		CYNTHIA_WHATSAPP_TEMPLATE: "HXtest",
		RESEND_API_KEY: "test",
		CYNTHIA_EMAIL_FROM: "test@example.test",
	};
	const calls: Request[] = [];
	const mock: typeof fetch = async (input, init) => {
		const request = new Request(input, init);
		calls.push(request);
		return request.url.includes("twilio.com")
			? Response.json({ sid: "SMtest" })
			: new Response(null, { status: 503 });
	};
	await notifyTeam({ ...receipt, demo: true }, phone, settings, mock);
	await notifyTeam(
		receipt,
		phone,
		{ ...settings, CYNTHIA_BOUTIQUE: "demo" },
		mock,
	);
	await notifyTeam(receipt, phone, { CYNTHIA_BOUTIQUE: "ouverte" }, mock);
	expect(calls).toHaveLength(0);
	expect(await notifyTeam(receipt, phone, settings, mock)).toEqual({
		whatsapp: "acceptée",
		email: "échec",
	});
	expect(calls).toHaveLength(2);
	const form = await calls[0].formData();
	expect(form.get("To")).toBe(`whatsapp:${site.phoneRaw}`);
	expect(JSON.parse(String(form.get("ContentVariables")))).toMatchObject({
		"1": receipt.reference,
		"4": phone,
	});
	expect(calls[1].headers.get("Idempotency-Key")).toBe("commande-CC-TEST");
	const email = await calls[1].json();
	expect(email.to).toEqual([site.email]);
	expect(email.text).toContain("Green");
	expect(email.text).toContain(phone);
});

test("Parcours ouvert sur une base de test isolée, notifications externes désactivées", async ({
	page,
	request,
}) => {
	const origin = "http://127.0.0.1:3216";
	await page.goto(origin + productPath);
	await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute(
		"content",
		/noindex/,
	);
	const json = JSON.parse(
		await page.locator('script[type="application/ld+json"]').innerText(),
	);
	const product = json["@graph"][2].mainEntity;
	expect(product["@type"]).toBe("Product");
	expect(product.color).toHaveLength(12);
	expect(product.offers.map((o: { price: number }) => o.price)).toEqual([
		3000, 5000, 6500, 12000,
	]);
	expect(await (await request.get(`${origin}/sitemap.xml`)).text()).toContain(
		site.url + productPath,
	);
	await page
		.getByLabel("Choisir une teinte par son nom")
		.selectOption("amethyst");
	await page.getByRole("button", { name: /Passer commande/ }).click();
	const dialog = page.getByRole("dialog");
	await expect(dialog.getByLabel("Nom complet")).toHaveValue("");
	await dialog.getByLabel("Nom complet").fill(sampleContact.name);
	await dialog.getByLabel("Téléphone au Cameroun").fill(sampleContact.phone);
	await dialog.getByLabel(/lieu de livraison/i).fill(sampleContact.address);
	const redirects: string[] = [];
	await page.route(/^https:\/\/wa\.me\//, (route) => {
		redirects.push(route.request().url());
		return route.fulfill({ status: 204 });
	});
	const saved = page.waitForResponse(origin + buy);
	await dialog.getByRole("button", { name: "Continuer sur WhatsApp" }).click();
	const receipt = await (await saved).json();
	expect(receipt).toMatchObject({
		demo: false,
		total: 4000,
		shade: "Amethyst",
		reference: expect.stringMatching(/^CC-/),
	});
	expect(receipt).not.toHaveProperty("phone");
	await expect(dialog).toContainText("Commande reçue");
	await expect.poll(() => redirects.length).toBe(1);
	expect(new URL(redirects[0]).searchParams.get("text")).toContain(
		receipt.reference,
	);
	await expect(dialog).toContainText("vérifier le stock");
	await expect(dialog).not.toContainText("commande est confirmée");
	await checkA11y(page);
	await expect
		.poll(async () => {
			const history = await request.get(origin + staff, {
				headers: { Authorization: `Bearer ${process.env.CYNTHIA_TEST_KEY}` },
			});
			const { orders } = await history.json();
			return orders.find(
				(o: { reference: string }) => o.reference === receipt.reference,
			)?.alerts;
		})
		.toEqual({ whatsapp: "non configurée", email: "non configurée" });
	await page.goto(`${origin}/gestion/commandes`);
	await page
		.getByLabel("Clé d’accès de l’institut")
		.fill(process.env.CYNTHIA_TEST_KEY ?? "");
	await page.getByRole("button", { name: "Voir les commandes" }).click();
	const line = page.locator("article").filter({ hasText: receipt.reference });
	await expect(line).toHaveCount(1);
	await expect(line).toContainText("À traiter");
	await expect(line.getByRole("link", { name: "Appeler" })).toHaveAttribute(
		"href",
		"tel:+237600000000",
	);
	const link = await line
		.getByRole("link", { name: "Relancer sur WhatsApp" })
		.getAttribute("href");
	const url = new URL(link ?? "");
	expect(url.pathname).toBe("/237600000000");
	expect(url.searchParams.get("text")).toContain(receipt.reference);
	await checkA11y(page);
});

test("Si un visuel manque, la formule et le montant restent accessibles", async ({
	page,
}) => {
	await page.route("**/*freshlook-colorblends-coffret*", (route) =>
		route.abort(),
	);
	await page.goto(productPath);
	await page.getByText("Kit complet", { exact: true }).click();
	await expect(
		page.getByRole("alert").filter({ hasText: "visuel" }),
	).toBeVisible();
	await page.getByRole("button", { name: /Passer commande/ }).click();
	await expect(page.getByRole("dialog")).toContainText("7 500 FCFA");
});

test("Publicité Facebook, présélection et redirection automatique vers WhatsApp sans compte", async ({
	page,
	request,
}) => {
	const origin = "http://127.0.0.1:3217";
	const navigations: string[] = [];
	const calls: string[] = [];
	await page.route(/^https:\/\//, (route) => {
		navigations.push(route.request().url());
		return route.fulfill({ status: 204 });
	});
	page.on("request", (req) => {
		if (req.method() === "POST") calls.push(req.url());
	});
	await page.goto(
		`${origin}${productPath}?formule=kit&quantite=2&teinte=green&utm_source=facebook&utm_medium=paid_social&utm_campaign=regard&fbclid=confidentiel&price=1`,
	);
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		"href",
		site.url + productPath,
	);
	await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
		"content",
		site.url + productPath,
	);
	await expect(
		page.getByRole("radio", { name: "Green", exact: true }),
	).toBeChecked();
	const open = page.getByRole("button", { name: /Passer commande/ });
	await expect(open).toContainText("12 000 FCFA");
	await page.getByLabel("Teinte de la deuxième paire").selectOption("honey");
	await open.click();
	const dialog = page.getByRole("dialog");
	const submit = dialog.getByRole("button", { name: "Continuer sur WhatsApp" });
	await submit.click();
	expect(navigations).toEqual([]);
	await dialog.getByLabel("Nom complet").fill("Essai & équipe");
	await dialog.getByLabel("Téléphone au Cameroun").fill(sampleContact.phone);
	await dialog.getByLabel(/lieu de livraison/i).fill("Makepe #2 + 3");
	await submit.click();
	await expect.poll(() => navigations.length).toBe(1);
	const url = new URL(navigations[0]);
	expect(url.origin + url.pathname).toBe("https://wa.me/237696565756");
	const text = url.searchParams.get("text") ?? "";
	for (const part of [
		"WA-",
		offer.id,
		offer.name,
		"2 × Kit complet",
		"Green et Honey",
		"Essai & équipe",
		sampleContact.phone,
		"Makepe #2 + 3",
		"13 000 FCFA",
		site.url + productPath,
	])
		expect(text.replace(/\s/g, " ")).toContain(part);
	expect(text).not.toMatch(/fbclid|confidentiel|utm_/);
	expect(calls.filter((url) => url.endsWith(buy))).toEqual([]);
	await expect(dialog).toContainText("Message prêt");
	await expect(dialog).not.toContainText("Commande reçue");
	await expect(
		dialog.getByRole("link", { name: "Ouvrir WhatsApp" }),
	).toHaveAttribute("href", navigations[0]);
	await dialog.getByText("WhatsApp ne s’ouvre pas ?").click();
	await expect(dialog).toContainText("Makepe #2 + 3");
	await checkA11y(page);
	expect((await request.post(origin + buy, { data: {} })).status()).toBe(503);
});

test("Un mauvais paramètre publicitaire ne modifie ni le tarif ni la destination", async ({
	page,
	request,
}) => {
	const origin = "http://127.0.0.1:3217";
	await page.goto(
		`${origin}${productPath}?teinte=inconnue&quantite=99&formule=kit&formule=simple&redirect=ailleurs`,
	);
	await expect(
		page.getByRole("button", { name: /Passer commande/ }),
	).toContainText("3 000 FCFA");
	await expect(
		page.getByRole("radio", { name: "Honey", exact: true }),
	).toBeChecked();
	expect((await request.get(`${origin}/produits/introuvable`)).status()).toBe(
		404,
	);
});

test("Le catalogue distingue les produits et conserve les anciens montants", () => {
	expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
	expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
	for (const p of products) {
		expect(p.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		expect(new Set(p.formats.map((f) => f.id)).size).toBe(p.formats.length);
		expect(new Set(p.shades.map((s) => s.id)).size).toBe(p.shades.length);
	}
	const future: Product = {
		...offer,
		id: "TEST",
		slug: "nouveau",
		presentation: "standard",
		name: "Produit test",
		shades: [],
		formats: [{ id: "unite", title: "Flacon", unit: "1 flacon", price: 4000 }],
	};
	const selection = {
		...initialSelection(future, {
			formule: "kit",
			quantite: "2",
			teinte: "blue",
		}),
		delivery: "retrait",
	};
	const original = quote(future, selection);
	expect(original).toMatchObject({
		quantity: 1,
		total: 4000,
		productId: "TEST",
		productSlug: "nouveau",
		shade: "",
	});
	expect(quote(future, { ...selection, quantity: 2 })).toBeNull();
	expect(quote(future, { ...selection, shade: "blue" })).toBeNull();
	const revision: Product = {
		...future,
		version: "2",
		formats: [{ ...future.formats[0], price: 4500 }],
	};
	expect(quote(revision, selection)).toMatchObject({
		total: 4500,
		productId: "TEST",
		version: "2",
	});
	expect(original?.total).toBe(4000);
});

test("Le lien de partage retrouve les deux teintes sans trace de la publicité", async ({
	page,
	context,
}) => {
	const origin = "http://127.0.0.1:3217";
	await context.grantPermissions(["clipboard-read", "clipboard-write"], {
		origin,
	});
	await page.goto(
		`${origin}${productPath}?formule=kit&teinte=blue&quantite=2&fbclid=prive&utm_source=facebook`,
	);
	await page.getByLabel("Teinte de la deuxième paire").selectOption("gray");
	await page
		.getByRole("button", { name: "Copier le lien de ma sélection" })
		.click();
	await expect(page.getByText("Lien copié", { exact: true })).toBeVisible();
	const url = new URL(
		await page.evaluate(() => navigator.clipboard.readText()),
	);
	expect(url.origin + url.pathname).toBe(site.url + productPath);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		formule: "kit",
		quantite: "2",
		teinte: "blue",
		teinte2: "gray",
	});
	await page.goto(origin + url.pathname + url.search);
	await expect(
		page.getByRole("button", { name: /Passer commande/ }),
	).toContainText("12 000 FCFA");
	await expect(page.getByLabel("Teinte de la deuxième paire")).toHaveValue(
		"gray",
	);
	await expect(
		page.getByRole("radio", { name: "Blue", exact: true }),
	).toBeChecked();
});
