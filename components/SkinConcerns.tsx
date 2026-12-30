import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { waLink } from "@/lib/site";

const concerns = [
	{
		name: "Acné et imperfections",
		text: "Nous commençons par faire le point sur votre nettoyage quotidien, les produits que vous utilisez et les zones où apparaissent les imperfections.",
	},
	{
		name: "Taches et hyperpigmentation",
		text: "Nous discutons de l’évolution de vos taches et de vos habitudes de soin avant de choisir un rituel pour votre teint.",
	},
	{
		name: "Teint terne et fatigue",
		text: "Hydratation ou soin éclat ? Vos sensations après le nettoyage nous aident à choisir entre les deux.",
	},
	{
		name: "Marques et pores visibles",
		text: "Nous observons le relief de votre peau et les zones qui vous préoccupent, puis nous vous présentons les soins envisageables.",
	},
];

export function SkinConcerns() {
	return (
		<section id="soins-visage" className="section-space bg-ivory">
			<div className="container-luxe grid items-center gap-10 md:grid-cols-[0.9fr_1fr] md:gap-[7%] lg:gap-[10%]">
				<Reveal className="relative order-last mx-auto w-full md:order-first">
					<div className="relative aspect-[6/5] overflow-hidden rounded-t-full bg-cream sm:aspect-[5/4] md:aspect-[4/5]">
						<Image
							src="/assets/images/brow_lift.avif"
							fill
							sizes="(min-width:1280px) 510px, (min-width:768px) 44vw, 92vw"
							alt="Une femme pose délicatement ses mains sur ses joues"
							className="object-cover object-[center_35%]"
						/>
					</div>
					<div className="pointer-events-none absolute -inset-x-2 -top-2 bottom-0 rounded-t-full border border-b-0 border-gold-deep/55 md:-inset-x-3 md:-top-3" />
				</Reveal>
				<Reveal delay={0.08}>
					<SectionHeading eyebrow="Notre philosophie">
						Chaque peau a <em>son histoire.</em>
					</SectionHeading>
					<p className="mt-6 max-w-lg text-pretty">
						Avant de choisir un soin, nous vous écoutons. Qu’aimeriez-vous
						changer, et qu’aimez-vous déjà dans votre peau&nbsp;?
					</p>
					<div className="mt-8 border-t border-royal/15">
						{concerns.map(({ name, text }) => (
							<details
								key={name}
								name="peau"
								className="group border-b border-royal/15"
							>
								<summary className="flex items-center justify-between gap-4 py-4 font-display text-xl font-semibold text-royal hover:text-royal-light lg:text-2xl">
									{name}
									<Plus
										aria-hidden="true"
										size={21}
										strokeWidth={1.4}
										className="shrink-0 transition-transform duration-500 ease-luxe group-open:rotate-45"
									/>
								</summary>
								<div className="answer pb-6 text-base">
									<p>{text}</p>
									<a
										className="text-link mt-2"
										href={waLink(
											`Bonjour Cynthia, j’aimerais vous parler de ma peau. Mon sujet est « ${name} ».`,
										)}
									>
										En parler sur WhatsApp{" "}
										<ArrowUpRight aria-hidden="true" size={16} />
									</a>
								</div>
							</details>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	);
}
