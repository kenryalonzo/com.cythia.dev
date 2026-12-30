"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Lotus } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

type Testimonial = {
	name: string;
	quote: string;
};

const testimonials: Testimonial[] = [
	{
		name: "Fatou K.",
		quote:
			"Un vrai moment de détente. Ma peau est ultra douce après chaque soin.",
	},
	{
		name: "Sandra M.",
		quote:
			"Ma peau n'a jamais été aussi belle ! Le microblading a vraiment changé ma vie.",
	},
	{
		name: "Lucie B.",
		quote:
			"Accueil chaleureux, soins professionnels et résultats au-delà de mes attentes.",
	},
	{
		name: "Aïcha D.",
		quote: "Le microblading est parfait, très naturel. Je recommande à 100% !",
	},
	{
		name: "Paul K.",
		quote:
			"Un soin du visage impeccable. Ma peau est revitalisée, je recommande vivement.",
	},
	{
		name: "Emmanuel N.",
		quote:
			"Très satisfait du microneedling. Résultats visibles dès la première séance.",
	},
];
const serviceReviews: Testimonial[] = [
	{
		name: "Marie L.",
		quote:
			"Ma peau a complètement changé ! Les soins sont incroyables, ma peau n'a jamais été aussi lumineuse et douce. Merci Cynthia !",
	},
	{
		name: "Aïcha D.",
		quote:
			"Professionnelle, accueil chaleureux et résultats visibles dès les premières séances. Je recommande les yeux fermés !",
	},
];

export function Testimonials({ services = false }: { services?: boolean }) {
	const reviews = services ? serviceReviews : testimonials;
	const [index, setIndex] = useState(0);
	const change = (step: number) =>
		setIndex((i) => (i + step + reviews.length) % reviews.length);
	const swipe = useRef<number | null>(null);
	return (
		<section
			aria-label="Témoignages"
			aria-roledescription="carrousel"
			className="relative isolate overflow-hidden bg-cream py-16 lg:py-24"
		>
			<Image
				src="/assets/images/background_last_section.webp"
				alt=""
				fill
				sizes="100vw"
				className="absolute -z-10 object-cover opacity-55"
			/>
			<Reveal className="container-luxe relative flex flex-col items-center text-center">
				<Lotus className="w-13 text-bronze" />
				<h2 className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-bronze">
					Témoignages
				</h2>
				<div
					className="my-6 grid w-full max-w-[51rem] touch-pan-y touch-pinch-zoom"
					onTouchStart={(event) => {
						swipe.current =
							event.touches.length === 1 ? event.touches[0].clientX : null;
					}}
					onTouchCancel={() => {
						swipe.current = null;
					}}
					onTouchEnd={(event) => {
						if (swipe.current === null) return;
						const distance = event.changedTouches[0].clientX - swipe.current;
						if (Math.abs(distance) > 60) change(distance < 0 ? 1 : -1);
						swipe.current = null;
					}}
					aria-live="polite"
					aria-atomic="true"
				>
					{reviews.map((item, i) => (
						<figure
							key={item.name}
							aria-hidden={index !== i}
							className="col-start-1 row-start-1 flex flex-col items-center justify-between gap-7 opacity-0 translate-y-2 transition-[opacity,translate] duration-700 ease-luxe aria-[hidden=false]:translate-y-0 aria-[hidden=false]:opacity-100 aria-[hidden=false]:delay-150 aria-[hidden=true]:invisible"
						>
							<blockquote className="my-auto text-balance font-display font-medium italic text-[clamp(1.5rem,3vw,2.65rem)] leading-[1.32] tracking-[-0.015em] text-royal">
								« {item.quote} »
							</blockquote>
							<figcaption className="flex items-center justify-center gap-3 font-medium text-royal">
								<span aria-hidden="true" className="h-px w-7 bg-gold-deep" />
								{item.name}
							</figcaption>
						</figure>
					))}
				</div>
				<div className="requires-script flex items-center justify-center gap-5">
					<button
						type="button"
						onClick={() => change(-1)}
						className="circle-button"
						aria-label="Témoignage précédent"
					>
						<ArrowLeft size={20} aria-hidden="true" />
					</button>
					<span className="text-sm font-medium text-royal tabular-nums">
						0{index + 1} <span className="mx-1 text-bronze">/</span> 0
						{reviews.length}
					</span>
					<button
						type="button"
						onClick={() => change(1)}
						className="circle-button"
						aria-label="Témoignage suivant"
					>
						<ArrowRight size={20} aria-hidden="true" />
					</button>
				</div>
			</Reveal>
		</section>
	);
}
