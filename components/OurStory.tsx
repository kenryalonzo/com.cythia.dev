import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const timeline = [
	[
		"2019",
		"Les premiers pas",
		"Cynthia imagine un lieu intimiste où parler de sa peau en toute confiance.",
	],
	[
		"2020",
		"De nouveaux soins",
		"La carte s’étoffe pour répondre aux demandes des premières clientes.",
	],
	[
		"2021",
		"Des liens durables",
		"Les clientes reviennent. Le suivi des soins prend une place centrale à l’institut.",
	],
	[
		"2022",
		"Des gestes plus précis",
		"Cynthia intègre de nouvelles techniques aux soins du visage.",
	],
	[
		"Aujourd’hui",
		"La transmission",
		"À son tour, Cynthia forme des professionnelles de la beauté à Douala.",
	],
];

export function OurStory() {
	return (
		<section id="histoire" className="section-space bg-ivory">
			<div className="container-luxe grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-[8%]">
				<Reveal className="md:sticky md:top-32">
					<SectionHeading eyebrow="Notre histoire">
						Du premier soin <em>à la transmission.</em>
					</SectionHeading>
					<p className="mt-6 max-w-md text-pretty">
						Cynthia a fait de l’écoute le premier geste de chaque rendez-vous.
						C’est aussi ce qu’elle tient à transmettre aux professionnelles
						qu’elle forme à Makepe.
					</p>
					<Link
						className="text-link mt-6"
						href="/prestation#formations"
						prefetch={false}
					>
						Découvrir les formations{" "}
						<ArrowUpRight aria-hidden="true" size={17} />
					</Link>
				</Reveal>
				<ol className="divide-y divide-royal/15 border-y border-royal/15">
					{timeline.map(([year, title, description]) => (
						<li key={year}>
							<Reveal className="grid gap-2 py-6 sm:grid-cols-[6rem_1fr] sm:gap-4">
								<span className="pt-1 text-sm font-medium tracking-wide text-bronze">
									{year}
								</span>
								<div>
									<h3 className="text-2xl font-semibold">{title}</h3>
									<p className="mt-2 text-base">{description}</p>
								</div>
							</Reveal>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
