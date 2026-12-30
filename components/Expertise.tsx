import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Expertise() {
	return (
		<section className="section-space bg-ivory">
			<div className="container-luxe grid items-center gap-10 md:grid-cols-2 md:gap-[9%]">
				<Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-square">
					<Image
						src="/assets/images/formation-soin.jpg"
						alt="Démonstration d’un soin du visage"
						fill
						sizes="(min-width:1280px) 550px,(min-width:768px) 44vw, 92vw"
						className="object-cover"
					/>
				</Reveal>
				<Reveal>
					<SectionHeading eyebrow="Notre engagement">
						Le temps <em>de vous écouter.</em>
					</SectionHeading>
					<p className="mt-6">
						Votre peau évolue. Un nouveau produit, un changement de routine, des
						tiraillements inhabituels… À chaque visite, nous faisons le point
						avec vous.
					</p>
					<p className="mt-4">
						Vous savez quels gestes nous proposons, pourquoi nous les
						choisissons et comment prendre soin de votre peau à la maison.
					</p>
					<Link prefetch={false} href="/prestation" className="text-link mt-7">
						Parcourir la carte des soins{" "}
						<ArrowUpRight aria-hidden="true" size={18} />
					</Link>
				</Reveal>
			</div>
		</section>
	);
}
