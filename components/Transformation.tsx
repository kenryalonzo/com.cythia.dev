import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { waLink } from "@/lib/site";

export function Transformation() {
	return (
		<section id="resultats" className="section-space bg-ivory">
			<div className="container-luxe grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-[7%]">
				<Reveal>
					<SectionHeading eyebrow="Résultats et suivi">
						Au fil <em>des soins.</em>
					</SectionHeading>
					<p className="mt-6 max-w-md">
						Une peau plus confortable, un teint plus uniforme ou des marques
						moins visibles… Au premier rendez-vous, nous définissons avec vous
						ce que vous aimeriez observer.
					</p>
					<p className="mt-4 max-w-md">
						À chaque visite, nous faisons le point sur les changements que vous
						avez remarqués et ajustons le soin si nécessaire.
					</p>
					<a
						className="text-link mt-7"
						href={waLink(
							"Bonjour Cynthia, je souhaite un premier rendez-vous pour faire le point sur ma peau.",
						)}
					>
						Demander conseil <ArrowUpRight aria-hidden="true" size={18} />
					</a>
				</Reveal>
				<Reveal className="grid grid-cols-2 gap-3 sm:gap-5" delay={0.1}>
					<div className="relative mb-12 aspect-[3/4] overflow-hidden rounded-2xl bg-cream sm:mb-16">
						<Image
							fill
							src="/assets/images/before-image.webp"
							alt="Détail d’une joue avec des marques et des irrégularités"
							sizes="(min-width:1280px) 310px, (min-width:768px) 26vw, 44vw"
							className="object-cover"
						/>
					</div>
					<div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-2xl bg-cream sm:mt-16">
						<Image
							fill
							src="/assets/images/after-image.webp"
							alt="Détail d’une peau au grain plus régulier"
							sizes="(min-width:1280px) 310px, (min-width:768px) 26vw, 44vw"
							className="object-cover"
						/>
					</div>
					<p className="col-span-2 text-sm">
						Images d’illustration. Les résultats varient d’une peau à l’autre.
					</p>
				</Reveal>
			</div>
		</section>
	);
}
