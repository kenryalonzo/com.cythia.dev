"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { LensProduct, Shade } from "@/lib/boutique/model";
import { cn } from "@/lib/utils";

const mobile = "(max-width: 767px)";

const frames = [
	{
		id: "portrait",
		label: "Regard",
		alt: "Portrait de campagne, simulation sur un regard brun",
	},
	{
		id: "simple",
		label: "Paire seule",
		alt: "Boîte violette FreshLook ColorBlends et ses deux lentilles emballées séparément",
	},
	{
		id: "kit",
		label: "Kit complet",
		alt: "Illustration du kit ouvert avec ses flacons, son étui et ses accessoires",
	},
] as const;
export type Frame = (typeof frames)[number]["id"];

// Les deux tracés suivent les paupières du portrait carré. Le centre reste
// transparent pour conserver la pupille et les reflets de la lumière.
function Iris({ shade }: { shade: Shade }) {
	const id = useId();
	return (
		<svg
			viewBox="0 0 1254 1254"
			aria-hidden="true"
			className={cn(
				"pointer-events-none absolute inset-0 size-full opacity-[.82] mix-blend-color transition-colors duration-700 ease-luxe",
				shade.color,
			)}
		>
			<defs>
				<radialGradient
					id={id}
					gradientUnits="userSpaceOnUse"
					r="60"
					cx="0"
					cy="0"
				>
					<stop offset=".18" stopColor="currentColor" stopOpacity="0" />
					<stop offset=".47" stopColor="currentColor" stopOpacity=".95" />
					<stop offset=".79" stopColor="currentColor" />
					<stop offset="1" stopColor="currentColor" stopOpacity="0" />
				</radialGradient>
			</defs>
			<g fill={`url(#${id})`}>
				<path
					transform="translate(234 404)"
					d="M-59 -9 Q-6 -36 60 -7 A59 56 0 1 1 -59 -9Z"
				/>
				<path
					transform="translate(842 360)"
					d="M-59 2 Q-9 -36 59 -13 A59 56 0 0 1 -59 2Z"
				/>
			</g>
		</svg>
	);
}

function Photo({
	visuals,
	frame,
	shade,
	large = false,
	onLoad,
	onError,
}: {
	visuals: LensProduct["visuals"];
	frame: Frame;
	shade: Shade;
	large?: boolean;
	onLoad?: () => void;
	onError?: () => void;
}) {
	const portrait = frame === "portrait";
	return (
		<span
			className={cn(
				"absolute overflow-hidden",
				portrait
					? cn(
							"top-0 isolate aspect-square",
							large ? "-left-[12%] w-[144%]" : "inset-x-0",
						)
					: "inset-0",
			)}
		>
			{!portrait && !large && (
				<Image
					src={visuals[frame]}
					fill
					sizes="48px"
					alt=""
					className="scale-125 object-cover blur-2xl md:hidden"
				/>
			)}
			<span
				className={cn(
					"absolute inset-0",
					!portrait &&
						!large &&
						"max-md:inset-x-auto max-md:left-1/2 max-md:aspect-square max-md:h-full max-md:-translate-x-1/2 max-md:mask-x-from-82% max-md:mask-x-to-100%",
				)}
			>
				{portrait && !large && (
					<link
						rel="preload"
						as="image"
						type="image/avif"
						href={visuals.mobile}
						media={mobile}
						fetchPriority="high"
					/>
				)}
				<picture>
					{portrait && !large && (
						<source media={mobile} type="image/avif" srcSet={visuals.mobile} />
					)}
					<Image
						onLoad={onLoad}
						onError={onError}
						alt={frames.find((item) => item.id === frame)?.alt ?? ""}
						loading="eager"
						fetchPriority={large ? undefined : "high"}
						fill
						src={visuals[frame]}
						sizes={
							large
								? portrait
									? "(max-width:768px) 135vw, 1254px"
									: "(max-width:768px) 92vw, 900px"
								: "(min-width:1280px) 590px, (min-width:768px) 48vw, 58vw"
						}
						className={portrait ? "object-cover" : "object-contain"}
					/>
				</picture>
				{portrait && <Iris shade={shade} />}
			</span>
		</span>
	);
}

type Props = {
	offer: LensProduct;
	shade: Shade;
	choose: (next: Shade) => void;
	frame: Frame;
	onChange: (frame: Frame) => void;
};
export function Lookbook({ offer, shade, frame, onChange, choose }: Props) {
	const visuals = offer.visuals;
	const zoom = useRef<HTMLDialogElement>(null);
	const [expanded, setExpanded] = useState(false);
	const [failed, setFailed] = useState<Frame | null>(null);
	const [loaded, setLoaded] = useState<Frame[]>([frame]);
	const displayed = loaded.includes(frame) ? frame : loaded[loaded.length - 1];
	function step(increment: number) {
		const shades: readonly Shade[] = offer.shades;
		choose(
			shades[
				(shades.indexOf(shade) + increment + shades.length) % shades.length
			],
		);
	}
	const caption =
		displayed === "portrait"
			? `Simulation · ${shade.label}`
			: displayed === "simple"
				? "Paire seule"
				: "Kit complet";
	return (
		<div className="min-w-0 md:sticky md:top-26">
			<div className="relative isolate aspect-[1.72] overflow-hidden rounded-2xl bg-cream-deep sm:max-md:aspect-[2] md:aspect-square md:rounded-3xl">
				<button
					type="button"
					className="group absolute inset-0 size-full cursor-zoom-in overflow-hidden focus-visible:-outline-offset-4"
					aria-label={`${caption} · Agrandir le visuel des lentilles`}
					aria-busy={frame !== displayed && failed !== frame}
					aria-haspopup="dialog"
					onClick={() => {
						setExpanded(true);
						zoom.current?.showModal();
					}}
				>
					{frames.map(({ id }) => (
						<span
							key={id}
							aria-hidden={displayed !== id}
							className={cn(
								"absolute inset-0 isolate overflow-hidden transition-[opacity,transform] duration-700 ease-luxe",
								displayed === id
									? "opacity-100 group-hover:scale-[1.025]"
									: "scale-[1.04] opacity-0",
							)}
						>
							{(loaded.includes(id) || frame === id) && (
								<Photo
									visuals={visuals}
									frame={id}
									shade={shade}
									onError={() => setFailed(id)}
									onLoad={() =>
										setLoaded((previous) =>
											previous.includes(id) ? previous : [...previous, id],
										)
									}
								/>
							)}
						</span>
					))}
					<span className="absolute bottom-3 left-3 rounded-full bg-ivory px-3 py-1.5 text-[.7rem] font-medium text-royal md:bottom-5 md:left-5 md:px-4 md:py-2 md:text-xs">
						{caption}
					</span>
					<span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-ivory text-royal shadow-soft md:right-5 md:bottom-5 md:size-12">
						<Expand size={17} aria-hidden="true" />
					</span>
				</button>
			</div>
			<div className="requires-script mt-2 flex items-center justify-between gap-1 md:mt-4 lg:justify-start lg:gap-5">
				{frames.map(({ id, label }) => (
					<button
						key={id}
						type="button"
						aria-pressed={frame === id}
						aria-label={
							id === "portrait"
								? "Regard · Simuler la teinte"
								: `${label} · Choisir cette formule`
						}
						onClick={() => {
							setFailed(null);
							onChange(id);
						}}
						className={cn(
							"group flex min-h-11 items-center gap-1.5 rounded-full px-0.5 text-xs text-royal lg:gap-2 lg:text-sm",
							frame === id && "font-semibold",
						)}
					>
						<span
							className={cn(
								"relative size-8 overflow-hidden rounded-full ring-offset-2 ring-offset-ivory transition-shadow duration-500 group-hover:ring-1 group-hover:ring-bronze max-[360px]:size-6 md:max-lg:size-7 lg:size-12",
								frame === id && "ring-[1.5px] ring-royal",
							)}
						>
							<Image
								alt=""
								src={visuals[id]}
								fill
								sizes="(min-width:1024px) 48px, 32px"
								className="object-cover"
							/>
						</span>
						{label}
					</button>
				))}
			</div>
			{failed === frame && (
				<p role="alert" className="mt-2 text-sm">
					Ce visuel est indisponible. Vous pouvez choisir une autre vue ou
					poursuivre votre commande.
				</p>
			)}
			<dialog
				ref={zoom}
				aria-label="Visuel agrandi"
				onClose={() => setExpanded(false)}
				className="fixed inset-0 m-auto w-[min(94vw,78dvh,55rem)] max-w-none rounded-3xl bg-ivory p-2 text-royal backdrop:bg-cream/95"
			>
				<div className="relative aspect-square overflow-hidden rounded-2xl">
					{expanded && (
						<Photo visuals={visuals} frame={displayed} shade={shade} large />
					)}
					<button
						type="button"
						aria-label="Fermer le visuel"
						className="circle-button absolute right-3 top-3 bg-ivory"
						onClick={() => zoom.current?.close()}
					>
						<X size={20} aria-hidden="true" />
					</button>
				</div>
				{expanded && (
					<div className="mt-1 flex items-center justify-center gap-2">
						{displayed === "portrait" && (
							<button
								type="button"
								className="circle-button shrink-0"
								aria-label="Teinte précédente"
								onClick={() => step(-1)}
							>
								<ChevronLeft size={20} aria-hidden="true" />
							</button>
						)}
						<p
							className="w-52 py-2 text-center text-sm font-medium"
							aria-live="polite"
						>
							{caption}
						</p>
						{displayed === "portrait" && (
							<button
								type="button"
								className="circle-button shrink-0"
								aria-label="Teinte suivante"
								onClick={() => step(1)}
							>
								<ChevronRight size={20} aria-hidden="true" />
							</button>
						)}
					</div>
				)}
			</dialog>
		</div>
	);
}
