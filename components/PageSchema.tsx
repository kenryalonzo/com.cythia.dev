import { pages, type Route, salon, website } from "@/lib/seo";
import { navLinks, site } from "@/lib/site";

type Question = { question: string; answer: string };

export function PageSchema({
	route,
	faqs,
	mainEntity,
	item,
}: {
	route: Route;
	faqs?: readonly Question[];
	mainEntity?: object;
	item?: { path: string; title: string; description: string; label: string };
}) {
	const { title, description } = item ?? pages[route];
	const type = pages[route].type;
	const url = new URL(item?.path ?? route, site.url).href;
	const breadcrumb =
		route === "/"
			? undefined
			: {
					"@type": "BreadcrumbList",
					itemListElement: [
						navLinks[0],
						item
							? { href: item.path, label: item.label }
							: navLinks.find((link) => link.href === route),
					].map((link, i) => ({
						"@type": "ListItem",
						position: i + 1,
						name: link?.label,
						item: new URL(link?.href ?? "/", site.url).href,
					})),
				};
	const page = {
		"@type": type,
		"@id": `${url}#webpage`,
		url,
		name: title,
		description,
		inLanguage: "fr-CM",
		isPartOf: { "@id": website["@id"] },
		about: { "@id": salon["@id"] },
		mainEntity: mainEntity ?? { "@id": salon["@id"] },
		breadcrumb,
	};
	const graph: object[] = [salon, website, page];
	if (faqs)
		graph.push({
			"@type": "FAQPage",
			"@id": `${url}#questions`,
			isPartOf: { "@id": page["@id"] },
			mainEntity: faqs.map(({ question, answer }) => ({
				"@type": "Question",
				name: question,
				acceptedAnswer: { "@type": "Answer", text: answer },
			})),
		});
	return (
		<script type="application/ld+json">
			{JSON.stringify({
				"@context": "https://schema.org",
				"@graph": graph,
			}).replace(/</g, "\\u003c")}
		</script>
	);
}
