import type { MetadataRoute } from "next";
import { pages } from "@/lib/seo";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: site.brand,
		short_name: "Cynthia",
		lang: "fr-CM",
		description: pages["/"].description,
		start_url: "/",
		display: "standalone",
		background_color: "#fafaf8",
		theme_color: "#fafaf8",
		icons: [192, 512].map((size) => ({
			src: `/icon-${size}.png`,
			sizes: `${size}x${size}`,
			type: "image/png",
		})),
	};
}
