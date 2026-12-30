"use client";

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const rooms = [
	{
		title: "L’accueil",
		alt: "Enseigne dorée à l’entrée de l’institut",
		src: "/assets/images/institut-1.webp",
	},
	{
		title: "La cabine de soin",
		alt: "Table de soin dans une cabine aux lumières chaudes",
		src: "/assets/images/institut-2.webp",
	},
	{
		title: "Le salon",
		alt: "Canapé et table basse dans le salon de l’institut",
		src: "/assets/images/institut-3.webp",
	},
	{
		title: "L’espace beauté",
		alt: "Miroir et espace de maquillage",
		src: "/assets/images/institut-4.webp",
	},
];

export function InstitutGallery() {
	const modal = useRef<HTMLDialogElement>(null);
	const [active, setActive] = useState<number | null>(null);
	const room = rooms[active ?? 0];
	const change = (step: number) =>
		setActive((i) => ((i ?? 0) + step + rooms.length) % rooms.length);

	return (
		<section className="section-space bg-cream" id="galerie">
			<div className="container-luxe">
				<Reveal>
					<SectionHeading eyebrow="Visite de l’institut">
						Une pause <em>à Makepe.</em>
					</SectionHeading>
				</Reveal>
				<div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
					{rooms.map(({ title, src, alt }, i) => (
						<Reveal
							key={src}
							delay={i * 0.06}
							className={cn(i % 2 === 1 && "mt-8 lg:mt-16")}
						>
							<button
								type="button"
								className="group block w-full text-left"
								aria-haspopup="dialog"
								aria-label={`Agrandir la photo — ${title}`}
								onClick={() => {
									setActive(i);
									modal.current?.showModal();
								}}
							>
								<span className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-cream-deep">
									<Image
										src={src}
										alt={alt}
										fill
										sizes="(min-width:1280px) 285px, (min-width:1024px) 23vw, 44vw"
										className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
									/>
									<span className="requires-script absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-ivory/95 text-royal transition-colors group-hover:bg-gold">
										<Maximize2 aria-hidden="true" size={16} />
									</span>
								</span>
								<span className="mt-4 block font-display text-xl leading-tight font-semibold text-royal sm:text-2xl">
									{title}
								</span>
							</button>
						</Reveal>
					))}
				</div>
			</div>
			<dialog
				ref={modal}
				aria-label="Photos de l’institut"
				className="fixed inset-0 m-auto w-[min(90vw,42rem)] max-h-[95dvh] max-w-none rounded-3xl bg-ivory p-4 text-royal shadow-card backdrop:bg-cream/90 backdrop:backdrop-blur-md"
				onClose={() => setActive(null)}
				onKeyDown={(e) => {
					if (e.key === "ArrowLeft") change(-1);
					if (e.key === "ArrowRight") change(1);
				}}
			>
				<button
					type="button"
					className="circle-button absolute top-7 right-7 z-10 bg-ivory"
					aria-label="Fermer la galerie"
					onClick={() => modal.current?.close()}
				>
					<X aria-hidden="true" size={19} />
				</button>
				{active !== null && (
					<div className="relative h-[min(71dvh,84vw,42rem)]">
						<Image
							key={room.src}
							fill
							src={room.src}
							alt={room.alt}
							sizes="(min-width:768px) 640px, 88vw"
							className="object-contain"
							quality={85}
							loading="eager"
						/>
					</div>
				)}
				<div className="mt-4 flex items-center justify-between gap-3">
					<button
						className="circle-button shrink-0"
						type="button"
						aria-label="Photo précédente"
						onClick={() => change(-1)}
					>
						<ArrowLeft aria-hidden="true" size={18} />
					</button>
					<p
						className="text-center font-display text-lg leading-tight"
						aria-live="polite"
					>
						{room.title}
					</p>
					<button
						className="circle-button shrink-0"
						type="button"
						aria-label="Photo suivante"
						onClick={() => change(1)}
					>
						<ArrowRight aria-hidden="true" size={18} />
					</button>
				</div>
			</dialog>
		</section>
	);
}
