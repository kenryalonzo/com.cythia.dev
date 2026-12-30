import { BeautyUnivers } from "@/components/BeautyUnivers";
import { CtaBanner } from "@/components/CtaBanner";
import { FAQ } from "@/components/FAQ";
import { PageSchema } from "@/components/PageSchema";
import { PrestationHero } from "@/components/PrestationHero";
import { Testimonials } from "@/components/Testimonials";
import { treatmentQuestions } from "@/lib/questions";
import { pageMetadata, salon } from "@/lib/seo";
import { site } from "@/lib/site";
import { collections } from "@/lib/treatments";

export const metadata = pageMetadata("/prestation");

const catalog = {
	...salon.hasOfferCatalog,
	itemListElement: collections.map(({ title, id, items }) => ({
		"@type": "OfferCatalog",
		name: title,
		url: `${site.url}/prestation#${id}`,
		itemListElement: items.map(({ name, description, from, anchor }) => ({
			"@type": "Offer",
			url: `${site.url}/prestation#${anchor ?? id}`,
			itemOffered: {
				"@type": "Service",
				name,
				description,
				serviceType: title,
				provider: { "@id": salon["@id"] },
				areaServed: site.city,
			},
			priceSpecification: from
				? {
						"@type": "PriceSpecification",
						priceCurrency: "XAF",
						minPrice: from,
					}
				: undefined,
		})),
	})),
};

export default function PrestationPage() {
	return (
		<>
			<PrestationHero />
			<BeautyUnivers />
			<Testimonials services />
			<FAQ items={treatmentQuestions} />
			<CtaBanner />
			<PageSchema
				route="/prestation"
				mainEntity={catalog}
				faqs={treatmentQuestions}
			/>
		</>
	);
}
