"use client";

import { ArrowDown, Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { type Frame, Lookbook } from "@/components/boutique/Lookbook";
import { ProductContact } from "@/components/boutique/ProductContact";
import {
	displayedSelection,
	type LensProduct,
	price,
	type Selection,
	type Shade,
} from "@/lib/boutique/model";
import { cn } from "@/lib/utils";

function Palette({
	offer,
	shade,
	duo,
	choose,
}: {
	offer: LensProduct;
	shade: Shade;
	duo: boolean;
	choose: (next: Shade) => void;
}) {
	return (
		<fieldset className="mt-1 min-w-0 md:mt-3">
			<legend className="sr-only">
				Nuancier de la {duo ? "première " : ""}paire
			</legend>
			<div className="flex w-full items-center justify-between gap-2 text-sm text-royal">
				<span className="font-semibold">
					{duo ? "Première paire" : "Votre teinte"}
				</span>
				<label className="relative flex min-h-10 items-center gap-1 rounded-lg font-medium has-focus-visible:outline-2">
					<span aria-live="polite">{shade.label}</span>
					<ChevronDown size={15} aria-hidden="true" />
					<select
						aria-label="Choisir une teinte par son nom"
						className="absolute inset-y-0 right-0 h-full w-full cursor-pointer text-base opacity-0"
						value={shade.id}
						onChange={(event) =>
							choose(
								offer.shades.find((s) => s.id === event.target.value) ?? shade,
							)
						}
					>
						{offer.shades.map((option) => (
							<option key={option.id} value={option.id}>
								{option.label}
							</option>
						))}
					</select>
				</label>
			</div>
			<div className="grid grid-cols-6 gap-y-0.5 min-[560px]:max-md:grid-cols-12 xl:grid-cols-12">
				{offer.shades.map((option) => (
					<label
						key={option.id}
						className="group relative grid min-h-11 cursor-pointer place-items-center"
						title={option.label}
					>
						<input
							type="radio"
							name="teinte"
							className="peer sr-only"
							value={option.id}
							checked={shade === option}
							aria-label={option.label}
							onClick={() => {
								if (option === shade) choose(option);
							}}
							onChange={() => choose(option)}
						/>
						<span
							aria-hidden="true"
							className={cn(
								"lens-sample size-8 ring-offset-2 ring-offset-ivory transition-[transform,box-shadow] duration-500 ease-luxe group-hover:scale-110 peer-checked:ring-2 peer-checked:ring-royal peer-focus-visible:outline-2 peer-focus-visible:outline-offset-5 peer-focus-visible:outline-royal",
								option.color,
							)}
						/>
					</label>
				))}
			</div>
		</fieldset>
	);
}

export function Lenses({
	offer,
	initial,
}: {
	offer: LensProduct;

	initial: Partial<Selection>;
}) {
	const [choice, setChoice] = useState(initial);
	const {
		quantity,
		shade: firstId,
		format: formatId,
		secondShade,
	} = displayedSelection(offer, choice);
	const shade = offer.shades.find((s) => s.id === firstId) ?? offer.shades[0];
	const second = offer.shades.find((s) => s.id === secondShade);
	const format =
		offer.formats.find((f) => f.id === formatId) ?? offer.formats[0];
	// Une publicité ouvre le conditionnement annoncé. Un lien de teinte ouvre la simulation.
	const [frame, setFrame] = useState<Frame>(
		initial.format && !initial.shade ? format.id : "portrait",
	);
	function chooseFrame(id: Frame) {
		if (id !== "portrait") setChoice({ ...choice, format: id });
		setFrame(id);
	}
	function setShade(value: Shade) {
		setChoice({ ...choice, shade: value.id });
	}
	function setSecond(value: Shade | null) {
		setChoice({ ...choice, shade: shade.id, secondShade: value?.id });
	}
	const [previewSecond, setPreviewSecond] = useState(false);

	return (
		<div
			id="choix"
			className="container-luxe grid items-start gap-2 pt-21 pb-10 sm:pt-26 md:grid-cols-[1.08fr_1fr] md:gap-[5%] md:pt-32 md:pb-18 lg:gap-[7%] lg:pt-36 xl:pt-39"
		>
			<Lookbook
				offer={offer}
				frame={frame}
				onChange={chooseFrame}
				choose={(next) => {
					if (previewSecond) setSecond(next);
					else setShade(next);
					setFrame("portrait");
				}}
				shade={previewSecond && second ? second : shade}
			/>
			<div className="min-w-0 self-start lg:self-center">
				<p className="eyebrow flex">FreshLook ColorBlends</p>
				<h1 className="mt-1.5 text-[clamp(1.9rem,9.5vw,3rem)] leading-[1.08] md:mt-3 md:text-[clamp(2rem,4.4vw,3.6rem)]">
					Lentilles <em>de couleur</em>
				</h1>
				<p className="mt-3 hidden max-w-md text-pretty text-base lg:block">
					Du brun velouté au bleu saphir, explorez douze nuances et trouvez
					celle qui vous ressemble.
				</p>
				<Palette
					offer={offer}
					shade={shade}
					duo={quantity === 2}
					choose={(option) => {
						setShade(option);
						setPreviewSecond(false);
						setFrame("portrait");
					}}
				/>
				<p className="mt-1 text-xs leading-relaxed">
					Rendu indicatif, variable selon la couleur de vos yeux.
				</p>
				<fieldset
					id="formule"
					aria-labelledby="titre-formule"
					className="mt-4 min-w-0 scroll-mt-32 md:mt-6 md:scroll-mt-120"
				>
					<legend className="mb-2 w-full text-sm font-semibold text-royal">
						<span id="titre-formule">Votre formule</span>
						<a
							href="#coffret"
							className="float-right -my-2 inline-flex min-h-9 items-center gap-1 rounded text-xs font-medium underline decoration-gold-deep underline-offset-4"
						>
							Comparer <ArrowDown size={14} aria-hidden="true" />
						</a>
					</legend>
					<div className="grid grid-cols-2 gap-2.5">
						{offer.formats.map((item) => (
							<label key={item.id} className="relative cursor-pointer">
								<input
									type="radio"
									name="formule"
									className="peer sr-only"
									value={item.id}
									checked={format === item}
									aria-describedby={`contenu-${item.id}`}
									onClick={() => {
										if (item === format) chooseFrame(item.id);
									}}
									onChange={() => chooseFrame(item.id)}
								/>
								<span className="flex h-full items-center gap-2 rounded-2xl border border-royal/20 bg-ivory/60 p-2 text-royal transition-colors duration-500 hover:border-royal peer-checked:border-royal peer-checked:bg-ivory peer-checked:ring-1 peer-checked:ring-royal peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 max-[365px]:gap-1.5 max-[365px]:p-1.5 lg:gap-3 lg:pr-4">
									<span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-cream max-[365px]:size-10 md:max-lg:size-10 lg:size-14">
										<Image
											src={offer.visuals[item.id]}
											alt=""
											fill
											sizes="(min-width:1024px) 56px, 48px"
											className="object-contain"
										/>
									</span>
									<span className="grow">
										<span className="block text-[.825rem] font-semibold max-[365px]:text-xs lg:text-sm">
											{item.title}
										</span>
										<span className="mt-0.5 block text-xs text-slate-ink lg:text-sm">
											{price(item.price)}
										</span>
									</span>
									{item === format && (
										<Check
											aria-hidden="true"
											size={16}
											strokeWidth={2.3}
											className="shrink-0 max-[410px]:absolute max-[410px]:-top-1 max-[410px]:-right-1 max-[410px]:rounded-full max-[410px]:bg-royal max-[410px]:p-0.5 max-[410px]:text-ivory md:max-lg:hidden"
										/>
									)}
								</span>
							</label>
						))}
					</div>
				</fieldset>
				<fieldset className="mt-3 flex min-w-0 flex-wrap items-center gap-2.5 md:mt-4">
					<legend className="sr-only">Quantité</legend>
					{[1, 2].map((n) => (
						<label key={n} className="cursor-pointer">
							<input
								type="radio"
								name="quantite"
								className="peer sr-only"
								checked={quantity === n}
								value={n}
								onChange={() => {
									setChoice({
										...choice,
										format: format.id,
										quantity: n,
										secondShade: n === 2 ? choice.secondShade : undefined,
									});
									setPreviewSecond(false);
								}}
							/>
							<span className="flex min-h-11 items-center gap-1 rounded-full border border-royal/20 px-3 text-xs font-medium text-royal transition-colors duration-500 hover:border-royal peer-checked:border-royal peer-checked:bg-royal-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 lg:px-4 lg:text-sm">
								{n === 1
									? format.unit
									: `${format.duo} · ${price(format.duoPrice)}`}
							</span>
						</label>
					))}
					<span className="text-xs font-medium text-bronze max-[500px]:hidden md:max-lg:hidden">
						Économisez {price(format.price * 2 - format.duoPrice)}
					</span>
				</fieldset>
				{quantity === 2 && (
					<label className="mt-2 flex min-h-11 items-center justify-between gap-2 text-sm font-semibold text-royal">
						Deuxième paire
						<select
							aria-label="Teinte de la deuxième paire"
							className="min-h-11 min-w-0 max-w-[57%] rounded-xl border border-royal/30 bg-ivory px-2 text-sm font-medium"
							value={second?.id ?? ""}
							onChange={(e) => {
								setSecond(
									offer.shades.find((s) => s.id === e.target.value) ?? null,
								);
								setPreviewSecond(true);
								setFrame("portrait");
							}}
						>
							<option value="">Même teinte</option>
							{offer.shades.map((item) => (
								<option key={item.id} value={item.id}>
									{item.label}
								</option>
							))}
						</select>
					</label>
				)}
				<ProductContact offer={offer} choice={choice} />
			</div>
		</div>
	);
}
