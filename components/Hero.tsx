import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Lotus } from "@/components/ui/Brand";
import { Button } from "@/components/ui/Button";
import mobilePortrait from "@/public/assets/images/hero-right-image-mobile.webp";

const mobileScreen = "(max-width: 34rem)";

function Seal() {
	return (
		<Link
			href="/a-propos"
			prefetch={false}
			aria-label="Cynthia Cosmétique Douala, découvrir l’institut"
			className="group absolute bottom-6 right-[max(4%,(100%-84rem)/2)] z-10 grid size-[5.5rem] place-items-center rounded-full bg-ivory/85 text-royal md:bottom-10 md:size-27 lg:size-32"
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 120 120"
				className="hero-seal absolute inset-0 size-full fill-current"
			>
				<defs>
					<path id="seal" d="M60 60m-45,0a45,45 0 1,1 90,0a45,45 0 1,1 -90,0" />
				</defs>
				<text fontSize="9.6" fontWeight="500" letterSpacing="1.9">
					<textPath href="#seal" textAnchor="middle" startOffset="25%">
						CYNTHIA COSMÉTIQUE{" "}
					</textPath>
					<textPath href="#seal" textAnchor="middle" startOffset="75%">
						DOUALA
					</textPath>
				</text>
				<g className="fill-gold-deep">
					<path d="m17 78 1.6 4.1 4.1 1.6-4.1 1.5L17 89l-1.6-3.8-4.1-1.5 4.1-1.6z" />
					<path d="m103 78 1.6 4.1 4.1 1.6-4.1 1.5-1.6 3.8-1.6-3.8-4.1-1.5 4.1-1.6z" />
				</g>
			</svg>
			<Lotus className="w-[43%] text-gold-deep transition-transform duration-700 ease-luxe group-hover:scale-110" />
		</Link>
	);
}

export function Hero() {
	return (
		<section
			id="accueil"
			aria-labelledby="titre-accueil"
			className="hero-paper relative isolate overflow-hidden"
		>
			<div className="container-luxe relative z-10 pointer-events-none flex flex-col justify-center pt-27 md:min-h-[clamp(39rem,min(96svh,64vw),57rem)] md:py-28 lg:pt-32 lg:pb-28">
				<div className="pointer-events-auto w-fit max-w-full md:max-w-[46%] xl:max-w-[50%]">
					<p className="eyebrow">Institut de beauté à Douala</p>
					<h1 id="titre-accueil" className="hero-title mt-4 md:mt-6">
						L’art du soin, <br />
						<em>
							l’éclat de{" "}
							<span className="relative inline-block">
								soi.
								<svg
									aria-hidden="true"
									className="absolute -bottom-[0.18em] -left-[10%] h-[0.22em] w-[125%] overflow-visible fill-none stroke-gold-deep"
									viewBox="0 0 172 22"
									preserveAspectRatio="none"
								>
									<path
										className="signature"
										pathLength="1"
										d="M2 18C46 6 110 0 167 4C132 5 79 11 58 19"
										strokeWidth="1.8"
										strokeLinecap="round"
									/>
								</svg>
							</span>
						</em>
					</h1>
					<div className="hero-intro">
						<p className="mt-7 max-w-[26rem] text-pretty text-base leading-[1.7] md:mt-9 xl:max-w-[30rem] xl:text-lg">
							À Makepe, Cynthia Cosmétique vous accueille pour vos soins du
							visage, le microneedling et la beauté du regard.
						</p>
						<div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 lg:gap-x-8 md:mt-9">
							<Button
								href="#soins-phares"
								size="lg"
								className="min-h-12 gap-2 px-4 text-[0.68rem] sm:px-4 lg:min-h-14 lg:gap-4 lg:px-7 lg:text-xs"
								icon={<ArrowDownRight size={18} strokeWidth={1.7} />}
							>
								<span>
									<span className="max-[360px]:sr-only">Découvrir </span>nos
									soins
								</span>
							</Button>
							<Link
								className="text-link text-[0.68rem] lg:text-xs"
								href="/a-propos"
								prefetch={false}
							>
								L’institut <ArrowUpRight size={16} aria-hidden="true" />
							</Link>
						</div>
					</div>
				</div>
				<a
					href="#soins-visage"
					aria-label="Défiler vers notre philosophie"
					className="group pointer-events-auto absolute bottom-9 hidden w-fit items-center gap-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-royal md:inline-flex"
				>
					<span className="grid size-11 place-items-center rounded-full border border-gold-deep/65 transition-colors duration-500 group-hover:bg-gold-soft">
						<ArrowDown
							aria-hidden="true"
							size={18}
							strokeWidth={1.4}
							className="transition-transform duration-500 ease-luxe group-hover:translate-y-1"
						/>
					</span>
					Défiler
				</a>
			</div>
			<div
				className="hero-portrait pointer-events-none -z-10"
				aria-hidden="true"
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 700 700"
					className="absolute left-[17%] top-[11%] w-[77%] overflow-visible text-gold-deep md:left-[19%] md:top-[10%] md:w-[66%]"
					fill="none"
				>
					<circle
						cx="350"
						cy="350"
						r="349"
						stroke="currentColor"
						strokeOpacity=".58"
						strokeWidth=".8"
					/>
					<path
						d="M98 89Q100 108 119 110Q100 112 98 131Q96 112 77 110Q96 108 98 89Z"
						fill="currentColor"
					/>
				</svg>
				{/* Le préchargement sans condition de l’image de bureau doublerait le transfert sur mobile. */}
				<link
					rel="preload"
					as="image"
					href={mobilePortrait.src}
					media={mobileScreen}
					fetchPriority="high"
				/>
				<picture className="absolute inset-0">
					<source media={mobileScreen} srcSet={mobilePortrait.src} />
					<Image
						src="/assets/images/hero-right-image.webp"
						alt=""
						loading="eager"
						fetchPriority="high"
						quality={85}
						fill
						sizes="(min-width: 768px) min(93vw, 1400px), 121vw"
						className="origin-bottom object-cover object-[53%_bottom] md:object-[30%_22%]"
					/>
				</picture>
			</div>
			<Seal />
		</section>
	);
}
