import { AboutHero } from "@/components/AboutHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Expertise } from "@/components/Expertise";
import { InstitutGallery } from "@/components/InstitutGallery";
import { OurStory } from "@/components/OurStory";
import { PageSchema } from "@/components/PageSchema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/a-propos");

export default function AProposPage() {
	return (
		<>
			<AboutHero />
			<OurStory />
			<InstitutGallery />
			<Expertise />
			<CtaBanner />
			<PageSchema route="/a-propos" />
		</>
	);
}
