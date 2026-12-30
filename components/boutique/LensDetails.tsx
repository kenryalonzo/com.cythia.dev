import { ArrowUp, Phone, Plus } from "lucide-react";
import Image from "next/image";

import type { LensProduct } from "@/lib/boutique/model";
import { price } from "@/lib/boutique/model";
import { site } from "@/lib/site";

export function lensFaqs(offer: LensProduct) {
	const [simple, kit] = offer.formats;
	const [delivery, pickup] = offer.fulfilment;

	return [
		{
			question: "Combien coûtent les lentilles à Douala ?",
			answer: `La paire seule coûte ${price(simple.price)}, les deux paires ${price(simple.duoPrice)}. Le kit complet coûte ${price(kit.price)}, les deux kits ${price(kit.duoPrice)}. Les frais de livraison s’ajoutent une seule fois par commande.`,
		},
		{
			question: "Comment savoir si ma teinte est disponible ?",
			answer: `Le nuancier donne un aperçu des couleurs, sans indiquer le stock. ${offer.followUp} Pour un duo, vous pouvez demander deux teintes différentes. L’institut confirmera la combinaison avec vous.`,
		},
		{
			question: "Quand et comment vais-je recevoir ma commande ?",
			answer: `À Douala, les frais de livraison sont ${delivery.estimated ? "estimés à" : "de"} ${price(delivery.fee)}. ${delivery.info} Vous payez à la livraison. ${pickup.info} Dans ce cas, vous réglez sur place, sans frais de livraison.`,
		},
		{
			question: "Que vérifier avant de porter des lentilles ?",
			answer:
				"Même pour des lentilles de couleur sans correction, demandez à un professionnel de la vue de vérifier qu’elles sont adaptées à vos yeux. Suivez la notice du fabricant pour le port et l’entretien.",
		},
	];
}

export function LensDetails({ offer }: { offer: LensProduct }) {
	return (
		<>
			<section className="section-space bg-ivory" aria-labelledby="coffret">
				<div className="container-luxe">
					<p className="eyebrow">Les deux formules</p>
					<h2
						className="mt-4 scroll-mt-32 text-[clamp(2rem,4vw,3.8rem)] text-balance md:scroll-mt-16"
						id="coffret"
					>
						Paire seule ou <em>kit complet ?</em>
					</h2>
					<div className="mt-7 grid grid-cols-2 gap-4 sm:gap-8 md:mt-10 lg:gap-[6%]">
						{offer.formats.map((format) => (
							<div key={format.id}>
								<div className="relative aspect-square overflow-hidden rounded-2xl bg-cream md:rounded-3xl">
									<Image
										fill
										alt={format.imageAlt}
										src={offer.visuals[format.id]}
										sizes="(min-width:1280px) 565px, 46vw"
										className="object-contain"
									/>
								</div>
								<div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:mt-6">
									<h3 className="text-xl sm:text-2xl lg:text-3xl">
										{format.title}
									</h3>
									<p className="text-sm font-semibold text-royal sm:text-base">
										{price(format.price)}
									</p>
								</div>
								<p
									id={`contenu-${format.id}`}
									className="mt-3 border-t border-gold-deep/40 pt-3 text-sm leading-relaxed sm:mt-4 sm:pt-4 sm:text-base"
								>
									{format.contents}
								</p>
							</div>
						))}
					</div>
					<div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
						<p className="text-xs">
							Visuels illustratifs. La teinte dépend de votre choix.
						</p>
						<a className="text-link" href="#formule">
							Choisir ma formule <ArrowUp size={16} aria-hidden="true" />
						</a>
					</div>
				</div>
			</section>
			<section className="section-space bg-cream" id="questions">
				<div className="container-luxe grid gap-7 md:grid-cols-[.8fr_1.2fr] md:gap-[8%]">
					<div>
						<p className="eyebrow">Cynthia à vos côtés</p>
						<h2 className="mt-4 text-[clamp(2rem,3.7vw,3.4rem)]">
							Avant de <em>commander.</em>
						</h2>
						<a href={`tel:${site.phoneRaw}`} className="text-link mt-5">
							<Phone size={16} aria-hidden="true" />
							Appeler l’institut
						</a>
					</div>
					<div className="divide-y divide-royal/15 border-y border-royal/15">
						{lensFaqs(offer).map(({ question, answer }) => (
							<details key={question} className="group">
								<summary className="flex min-h-16 items-center justify-between gap-6 py-5 font-medium text-royal">
									{question}
									<Plus
										aria-hidden="true"
										size={19}
										className="shrink-0 transition-transform duration-500 ease-luxe group-open:rotate-45"
									/>
								</summary>
								<p className="answer pb-6 pr-3 text-base">{answer}</p>
							</details>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
