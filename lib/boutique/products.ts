import { lenses } from "./lenses";
import type { Product } from "./model";

// Source de données remplaçable. Les identifiants et les liens publiés restent stables.
export const products: readonly Product[] = [lenses];

export function findProductBySlug(slug: string) {
	return products.find((item) => item.slug === slug);
}
export function findProductById(id: string) {
	return products.find((item) => item.id === id);
}
