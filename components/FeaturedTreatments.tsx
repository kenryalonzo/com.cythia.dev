"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productPath } from "@/lib/site";
import { featured, price } from "@/lib/treatments";
import { cn } from "@/lib/utils";

export function FeaturedTreatments() {
	const [active, setActive] = useState(0);
	return (
		<section className="section-space bg-cream" id="soins-phares">
			<div className="container-luxe">
				<Reveal className="flex flex-wrap items-end justify-between gap-5">
					<SectionHeading eyebrow="La carte de l’institut">
						Nos soins <em>phares.</em>
					</SectionHeading>
					<Link prefetch={false} href="/prestation" className="text-link">
						Tous les soins et tarifs{" "}
						<ArrowUpRight aria-hidden="true" size={18} />
					</Link>
				</Reveal>
				<Reveal className="mt-9 grid items-stretch gap-[6%] lg:mt-14 lg:grid-cols-[1.15fr_1fr]">
					<ul className="divide-y divide-royal/15 border-y border-royal/15">
						{featured.map((item, i) => (
							<li key={item.name}>
								<Link
									href={`/prestation#${item.id}`}
									prefetch={false}
									onFocus={() => setActive(i)}
									onPointerEnter={() => setActive(i)}
									className="group flex items-center gap-4 py-6 sm:gap-6 lg:py-7"
								>
									<span
										className="hidden self-start pt-2 text-xs font-medium text-bronze lg:block"
										aria-hidden="true"
									>
										0{i + 1}
									</span>
									<div className="relative size-16 shrink-0 overflow-hidden rounded-2xl sm:size-24 lg:hidden">
										<Image
											src={item.image}
											alt=""
											fill
											sizes="(min-width:640px) 96px,64px"
											className="object-cover"
										/>
									</div>
									<div className="grow">
										<h3 className="font-display text-[1.35rem] font-semibold sm:text-3xl lg:text-[2.1rem]">
											{item.name}
										</h3>
										<p className="mt-2 hidden max-w-sm text-[0.96rem] sm:block">
											{item.description}
										</p>
										<p className="mt-2 text-sm font-medium text-royal">
											Dès {price(item.from)}
										</p>
									</div>
									<span
										className={cn(
											"grid size-7 shrink-0 place-items-center rounded-full text-royal transition-colors duration-500 group-hover:bg-gold sm:size-12",
											i === active && "lg:bg-gold",
										)}
									>
										<ArrowRight
											size={21}
											strokeWidth={1.5}
											aria-hidden="true"
											className="-rotate-45 transition-transform duration-500 ease-luxe group-hover:rotate-0 group-focus-visible:rotate-0"
										/>
									</span>
								</Link>
							</li>
						))}
					</ul>
					<div
						className="relative hidden overflow-hidden rounded-3xl bg-cream-deep lg:block"
						aria-hidden="true"
					>
						{featured.map(({ name, image }, i) => (
							<Image
								key={name}
								src={image}
								fill
								sizes="(min-width: 1280px) 530px, 42vw"
								alt=""
								className={cn(
									"object-cover transition-[opacity,transform] duration-900 ease-luxe",
									i === active ? "opacity-100" : "scale-105 opacity-0",
								)}
							/>
						))}
						<div className="absolute bottom-5 left-5 rounded-full bg-ivory px-5 py-2 text-sm font-medium text-royal tabular-nums">
							0{active + 1} <span className="mx-1 text-bronze">/</span> 0
							{featured.length}
						</div>
					</div>
				</Reveal>
				<Reveal className="mt-12 overflow-hidden rounded-3xl bg-ivory lg:mt-20">
					<Link
						href={productPath}
						prefetch={false}
						className="group relative block min-h-72 overflow-hidden rounded-3xl focus-visible:-outline-offset-4 md:flex md:min-h-80 md:items-center lg:min-h-96"
					>
						<div className="relative aspect-[1.95] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[85%]">
							<Image
								src="/assets/boutique/campagne-regard-cynthia.webp"
								alt=""
								fill
								sizes="(min-width:1280px) 1020px, 90vw"
								className="object-cover object-right transition-transform duration-900 ease-luxe group-hover:scale-[1.035]"
							/>
							<div className="absolute inset-0 bg-linear-to-t from-ivory via-transparent via-20% to-transparent md:bg-linear-to-r md:via-ivory/80 md:via-20% md:to-transparent md:to-50%" />
						</div>
						<div className="relative px-6 pb-8 sm:px-10 md:max-w-[54%] md:py-10 lg:px-15">
							<p className="eyebrow">La boutique</p>
							<h3 className="mt-3 text-[clamp(2rem,4vw,3.6rem)]">
								Lentilles <br className="hidden md:block" />
								<em>de couleur.</em>
							</h3>
							<span className="text-link mt-5 lg:mt-8">
								Explorer les 12 teintes{" "}
								<ArrowUpRight size={18} aria-hidden="true" />
							</span>
						</div>
					</Link>
				</Reveal>
			</div>
		</section>
	);
}
