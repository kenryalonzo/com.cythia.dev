import type { MetadataRoute } from "next";
import { productUrl, shopPath } from "@/lib/boutique/links";
import { products } from "@/lib/boutique/products";
import { navLinks, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = new Set([
		...navLinks.map(({ href }) => new URL(href, site.url).href),
		new URL(shopPath, site.url).href,
		...products.map(({ slug }) => productUrl(slug)),
	]);
	return Array.from(pages, (url) => ({ url }));
}
