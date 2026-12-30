import { ArrowUp, Phone, Plus } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { LensProduct } from "@/lib/boutique/model";
import { site } from "@/lib/site";
import { price } from "@/lib/treatments";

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
	const kit = offer.formats[1];
	return (
		<>
			<section className="section-space bg-ivory" aria-labelledby="coffret">
				<Reveal className="container-luxe grid items-center gap-8 md:grid-cols-2 md:gap-[8%]">
					<div className="relative aspect-square overflow-hidden rounded-3xl bg-cream md:order-last">
						<Image
							fill
							alt="Coffret ouvert, étui bicolore, deux fioles de lentilles et accessoires"
							src={offer.visuals.kit}
							sizes="(min-width:1280px) 550px, (min-width:768px) 44vw, 92vw"
							className="object-cover"
						/>
						<span className="absolute bottom-4 left-4 rounded-full bg-ivory px-3 py-1.5 text-xs text-royal">
							Illustration du coffret
						</span>
					</div>
					<div>
						<p className="eyebrow">Le kit complet</p>
						<h2 className="mt-4 text-[clamp(2.2rem,4vw,3.8rem)]" id="coffret">
							À l’intérieur <br className="hidden md:block" />
							<em>du coffret.</em>
						</h2>
						<p className="mt-5 max-w-md">
							Choisissez la paire seule ou retrouvez votre teinte dans le
							coffret complet, à {price(kit.price)}.
						</p>
						<ul className="mt-6 divide-y divide-gold-deep/30 border-y border-gold-deep/30 text-base text-royal">
							{[
								"Une paire de lentilles en fioles individuelles",
								"Un étui de rangement à deux compartiments",
								"Deux flacons",
								"Une pince et un applicateur",
							].map((item, i) => (
								<li key={item} className="flex items-baseline gap-5 py-3">
									<span
										className="font-display text-sm italic text-bronze"
										aria-hidden="true"
									>
										0{i + 1}
									</span>
									{item}
								</li>
							))}
						</ul>
						<a className="text-link mt-6" href="#choix">
							Choisir ma formule <ArrowUp size={16} aria-hidden="true" />
						</a>
					</div>
				</Reveal>
			</section>
			<section className="section-space bg-cream" id="questions">
				<Reveal className="container-luxe grid gap-7 md:grid-cols-[.8fr_1.2fr] md:gap-[8%]">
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
				</Reveal>
			</section>
		</>
	);
}
