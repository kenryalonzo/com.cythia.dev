import { CtaBanner } from "@/components/CtaBanner";
import { FAQ } from "@/components/FAQ";
import { FeaturedTreatments } from "@/components/FeaturedTreatments";
import { Hero } from "@/components/Hero";
import { PageSchema } from "@/components/PageSchema";
import { SkinConcerns } from "@/components/SkinConcerns";
import { Testimonials } from "@/components/Testimonials";
import { Transformation } from "@/components/Transformation";
import { questions } from "@/lib/questions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

export default function Home() {
	return (
		<>
			<Hero />
			<SkinConcerns />
			<FeaturedTreatments />
			<Transformation />
			<Testimonials />
			<FAQ items={questions} />
			<CtaBanner />
			<PageSchema route="/" faqs={questions} />
		</>
	);
}
