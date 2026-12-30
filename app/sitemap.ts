import type { MetadataRoute } from "next";
import { availableForSale } from "@/lib/boutique/catalogue";
import { products } from "@/lib/boutique/products";
import { navLinks, pathForProduct, productPath, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
	return navLinks
		.flatMap(({ href }) =>
			href !== productPath
				? [href]
				: availableForSale()
					? products.map((p) => pathForProduct(p.slug))
					: [],
		)
		.map((path) => ({ url: new URL(path, site.url).href }));
}
