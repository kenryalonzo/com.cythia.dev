import { expect, test } from "@playwright/test";
import { navLinks, productPath, site } from "../lib/site";
import { collections } from "../lib/treatments";
import { checkA11y } from "./accessibility";

for (const { href, label } of navLinks) {
	test(`${label} — accessibilité, navigation et référencement`, async ({
		page,
	}) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		const response = await page.goto(href);
		expect(response?.status()).toBe(200);
		await page.evaluate(() => document.fonts.ready);
		await expect(page.locator("h1")).toHaveCount(1);
		await expect(page.locator("h1")).toBeVisible();
		await expect(page).toHaveTitle(/Douala/);
		const canonical = await page
			.locator('link[rel="canonical"]')
			.getAttribute("href");
		expect(new URL(canonical ?? "").href).toBe(new URL(href, site.url).href);
		for (const key of ["title", "description", "image", "url"]) {
			await expect(page.locator(`meta[property="og:${key}"]`)).toHaveAttribute(
				"content",
				/.+/,
			);
		}
		const graph = JSON.parse(
			await page.locator('script[type="application/ld+json"]').innerText(),
		)["@graph"];
		const [salon, , current, faq] = graph;
		expect(salon.telephone).toBe(site.phoneRaw);
		expect(salon.openingHoursSpecification[0]).toMatchObject({
			opens: site.opens,
			closes: site.closes,
		});
		expect(current.url).toBe(new URL(href, site.url).href);
		if (href !== "/")
			expect(
				current.breadcrumb.itemListElement.map(
					(item: { name: string }) => item.name,
				),
			).toEqual(["Accueil", label]);
		if (faq) {
			await expect(page.locator("#questions summary")).toHaveText(
				faq.mainEntity.map((item: { name: string }) => item.name),
			);
			await expect(page.locator("#questions .answer")).toHaveText(
				faq.mainEntity.map(
					(item: { acceptedAnswer: { text: string } }) =>
						item.acceptedAnswer.text,
				),
			);
		}
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		).toBe(true);
		expect(
			await page.evaluate(
				() =>
					document
						.getAnimations()
						.filter((animation) => animation.playState === "running").length,
			),
		).toBe(0);
		await checkA11y(page);
		expect(errors).toEqual([]);
	});
}

test("Portrait unique, navigation clavier et témoignages", async ({
	page,
	isMobile,
}) => {
	const portraits: string[] = [];
	page.on("request", (request) => {
		if (request.url().includes("hero-right-image"))
			portraits.push(request.url());
	});
	await page.goto("/");
	expect(portraits).toHaveLength(1);
	expect(portraits[0].includes("mobile")).toBe(isMobile);
	await page.keyboard.press("Tab");
	await expect(
		page.getByRole("link", { name: "Aller au contenu" }),
	).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page.locator("main")).toBeFocused();
	const first = page.locator("#soins-visage summary").first();
	await first.focus();
	await page.keyboard.press("Enter");
	await expect(page.locator("#soins-visage details[open]")).toHaveCount(1);
	const feedback = page.getByRole("region", { name: "Témoignages" });
	await expect(feedback.locator("figure:visible blockquote")).toHaveCount(1);
	const before = await feedback
		.locator("figure:visible blockquote")
		.innerText();
	await feedback.getByRole("button", { name: "Témoignage suivant" }).click();
	await expect(feedback.locator("figure:visible blockquote")).not.toHaveText(
		before,
	);
	await feedback.getByRole("button", { name: "Témoignage précédent" }).click();
	await expect(feedback.locator("figure:visible blockquote")).toHaveText(
		before,
	);
	const question = page.locator("#questions summary").first();
	await question.click();
	await expect(page.locator("#questions .answer").first()).toBeVisible();
});

test("Menu, galerie et retour du focus", async ({ page, isMobile }) => {
	await page.goto("/");
	if (isMobile) {
		const toggle = page.getByRole("button", { name: "Ouvrir le menu" });
		await toggle.click();
		await expect(page.getByRole("dialog")).toBeVisible();
		await expect(
			page.getByRole("button", { name: "Fermer le menu" }),
		).toBeFocused();
		await checkA11y(page);
		await page.keyboard.press("Escape");
		await expect(toggle).toBeFocused();
		await toggle.click();
	}
	await page
		.locator("header")
		.getByRole("link", { name: "L’institut", exact: true })
		.click();
	await expect(page).toHaveURL(/\/a-propos$/);
	const photo = page.getByRole("button", { name: /Agrandir la photo/ }).first();
	await photo.click();
	const dialog = page.getByRole("dialog", { name: "Photos de l’institut" });
	await expect(dialog).toBeVisible();
	await page.keyboard.press("ArrowRight");
	await expect(dialog).toContainText("La cabine de soin");
	await checkA11y(page);
	await page.keyboard.press("Escape");
	await expect(photo).toBeFocused();
});

test("Accès aux six rubriques et cohérence des prix", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("link", { name: /Découvrir nos soins/i }).click();
	await page.locator('#soins-phares a[href$="#microneedling"]').click();
	await expect(page).toHaveURL(/prestation#microneedling$/);
	await expect(page.locator("#microneedling h2")).toBeInViewport();
	const schema = JSON.parse(
		await page.locator('script[type="application/ld+json"]').innerText(),
	)["@graph"][2].mainEntity;
	expect(schema.itemListElement).toHaveLength(collections.length);
	for (const [i, collection] of collections.entries()) {
		await page.locator(`nav a[href="#${collection.id}"]`).click();
		const section = page.locator(`#${collection.id}`);
		await expect(section.getByRole("heading", { level: 2 })).toHaveText(
			collection.title,
		);
		await expect(section).toBeInViewport();
		const category = schema.itemListElement[i];
		expect(category.url).toBe(`${site.url}/prestation#${collection.id}`);
		for (const [j, item] of collection.items.entries()) {
			const offer = category.itemListElement[j];
			const targetId = item.anchor ?? collection.id;
			expect(offer.url).toBe(`${site.url}/prestation#${targetId}`);
			const target = page.locator(`#${targetId}`);
			await expect(target).toHaveCount(1);
			if (item.anchor) await expect(target).toContainText(item.name);
			expect(offer.priceSpecification?.minPrice).toBe(item.from);
			if (item.from)
				await expect(target).toContainText(
					`${item.from.toLocaleString("fr-FR")} FCFA`,
				);
		}
	}
});

test("Indexation des pages publiques, partage et page introuvable", async ({
	page,
	request,
}) => {
	const robots = await request.get("/robots.txt");
	expect(await robots.text()).toContain(`Sitemap: ${site.url}/sitemap.xml`);
	const sitemap = await request.get("/sitemap.xml");
	expect(sitemap.ok()).toBe(true);
	const locations = [
		...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
	];
	expect(locations.map(([, url]) => url)).toEqual(
		navLinks
			.filter((link) => link.href !== productPath)
			.map(({ href }) => new URL(href, site.url).href),
	);
	await page.goto("/");
	const image = new URL(
		(await page.locator('meta[property="og:image"]').getAttribute("content")) ??
			"",
	);
	expect(image.origin).toBe(site.url);
	const preview = await request.get(image.pathname);
	expect(preview.ok()).toBe(true);
	expect(preview.headers()["content-type"]).toContain("image/");
	const missing = await page.goto("/page-inconnue");
	expect(missing?.status()).toBe(404);
	await expect(
		page.locator('meta[name="robots"][content*="noindex"]').first(),
	).toBeAttached();
	await expect(page.locator("h1")).toHaveText("Page introuvable");
	await checkA11y(page);
	await page.getByRole("link", { name: "Retour à l’accueil" }).click();
	await expect(page).toHaveURL("/");
});

test("Demande modifiable sans envoi, carte à la demande", async ({ page }) => {
	const external: string[] = [];
	await page.route(/^https:\/\//, (route) => {
		external.push(route.request().url());
		return route.abort();
	});
	await page.goto("/contact");
	const name = page.getByLabel("Nom complet");
	const submit = page.getByRole("button", { name: "Préparer ma demande" });
	await expect(name).toBeEnabled();
	await name.fill("    ");
	await submit.click();
	await expect(name).toBeFocused();
	await name.fill("Camille Essai");
	await page.getByRole("combobox").selectOption({ label: "Soin du visage" });
	const message = "Samedi à 11 h & si possible après-midi ?";
	await page.locator("textarea").fill(message);
	await submit.click();
	await expect(
		page.getByRole("heading", { name: "Vérifiez votre message" }),
	).toBeFocused();
	const whatsapp = new URL(
		(await page
			.getByRole("link", { name: /Ouvrir WhatsApp/ })
			.getAttribute("href")) ?? "",
	);
	const mail = new URL(
		(await page
			.getByRole("link", { name: /Ouvrir ma messagerie/ })
			.getAttribute("href")) ?? "",
	);
	expect(whatsapp.pathname).toBe(`/${site.phoneRaw.slice(1)}`);
	expect(whatsapp.searchParams.get("text")).toContain(message);
	expect(mail.searchParams.get("body")).toBe(whatsapp.searchParams.get("text"));
	await page.getByRole("button", { name: "Modifier ma demande" }).click();
	await expect(name).toBeFocused();
	await expect(page.locator("textarea")).toHaveValue(message);
	await expect(page.locator("iframe")).toHaveCount(0);
	expect(external).toEqual([]);
	await page.getByRole("button", { name: "Afficher Google Maps" }).click();
	await expect(page.locator("iframe")).toHaveAttribute(
		"src",
		/maps.google.com/,
	);
});

test("Contenu public sans JavaScript", async ({ browser, baseURL }) => {
	const context = await browser.newContext({
		javaScriptEnabled: false,
		baseURL,
	});
	try {
		const page = await context.newPage();
		await page.goto("/");
		await expect(page.locator("h1")).toBeVisible();
		await expect(page.locator("#soins-phares")).toContainText("Microneedling");
		await page.locator("#questions summary").first().click();
		await expect(page.locator("#questions .answer").first()).toBeVisible();
		await expect(page.locator("footer a[href^='tel:']")).toBeVisible();
	} finally {
		await context.close();
	}
});
