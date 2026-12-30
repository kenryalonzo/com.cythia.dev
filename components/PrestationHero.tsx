import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { collections } from "@/lib/treatments";

export function PrestationHero() {
	return (
		<>
			<section className="hero-paper relative isolate overflow-hidden">
				<div className="container-luxe relative pt-28 pb-14 sm:pt-36 md:py-32 lg:pt-44 lg:pb-26">
					<p className="eyebrow">Prestations et tarifs à Douala</p>
					<h1 className="page-title mt-5 max-md:max-w-[6em]">
						La carte <em>des soins.</em>
					</h1>
					<p className="hero-intro mt-6 max-w-lg text-pretty md:max-w-[50%] lg:text-lg">
						Un soin du visage, une ligne de sourcils ou une pause entre deux
						journées bien remplies. Retrouvez les tarifs de l’institut et
						choisissez votre rendez-vous.
					</p>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute -right-14 top-36 -z-10 aspect-[1.78] w-[52%] max-w-60 opacity-75 sm:top-38 md:top-auto md:bottom-0 md:-right-[18%] md:w-[60%] md:max-w-none md:opacity-100"
					>
						<Image
							priority
							fill
							src="/assets/images/background-segond-section.webp"
							alt=""
							sizes="(min-width:1280px) 760px, 60vw"
							className="object-contain opacity-90"
						/>
					</div>
				</div>
			</section>
			<nav
				id="carte"
				aria-label="Catégories de soins"
				className="border-y border-gold-deep/30 bg-ivory"
			>
				<ul className="container-luxe grid grid-cols-2 gap-x-4 py-4 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-0 lg:py-6">
					{collections.map(({ id, shortTitle }, index) => (
						<li key={id}>
							<a
								href={`#${id}`}
								className="group flex min-h-12 items-center gap-2 text-[0.8rem] font-medium text-royal hover:text-royal-light sm:text-[0.94rem] xl:text-base"
							>
								<span aria-hidden="true" className="text-[0.7rem] text-bronze">
									0{index + 1}
								</span>
								{shortTitle}
								<ArrowDownRight
									aria-hidden="true"
									size={16}
									strokeWidth={1.5}
									className="hidden transition-transform duration-500 ease-luxe group-hover:translate-y-1 sm:inline"
								/>
							</a>
						</li>
					))}
				</ul>
			</nav>
		</>
	);
}
