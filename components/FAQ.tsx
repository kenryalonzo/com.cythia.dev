import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQ({
	items,
}: {
	items: readonly { question: string; answer: string }[];
}) {
	return (
		<section id="questions" className="section-space bg-ivory">
			<div className="container-luxe grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-[6%]">
				<Reveal>
					<SectionHeading eyebrow="Questions fréquentes">
						Avant <em>votre visite.</em>
					</SectionHeading>
					<Link href="/contact" prefetch={false} className="text-link mt-5">
						Poser une question <ArrowUpRight aria-hidden="true" size={18} />
					</Link>
				</Reveal>
				<Reveal className="border-t border-royal/15">
					{items.map(({ question, answer }) => (
						<details
							key={question}
							name="questions"
							className="group border-b border-royal/15"
						>
							<summary className="flex items-center justify-between gap-5 py-6 font-display text-xl font-semibold leading-snug text-royal hover:text-royal-light lg:text-2xl">
								{question}
								<Plus
									aria-hidden="true"
									className="shrink-0 transition-transform duration-500 ease-luxe group-open:rotate-45"
									size={23}
									strokeWidth={1.4}
								/>
							</summary>
							<p className="answer max-w-xl pb-7 pr-5">{answer}</p>
						</details>
					))}
				</Reveal>
			</div>
		</section>
	);
}
