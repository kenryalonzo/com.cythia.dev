"use client";

import { ArrowRight, Check, ChevronDown, Truck } from "lucide-react";
import { useRef, useState } from "react";
import { Checkout } from "@/components/boutique/Checkout";
import { CopyProductLink } from "@/components/boutique/CopyProductLink";
import { type Frame, Lookbook } from "@/components/boutique/Lookbook";
import { OrderLabel } from "@/components/boutique/ShopControls";
import { Button } from "@/components/ui/Button";
import type { LensProduct, Selection, Shade, Shop } from "@/lib/boutique/model";
import { site, waLink } from "@/lib/site";
import { price } from "@/lib/treatments";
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
	shop,
	initial,
}: {
	offer: LensProduct;
	shop: Shop | null;
	initial: Selection;
}) {
	const [shade, setShade] = useState<Shade>(
		() => offer.shades.find((s) => s.id === initial.shade) ?? offer.shades[0],
	);
	const [second, setSecond] = useState<Shade | null>(
		() => offer.shades.find((s) => s.id === initial.secondShade) ?? null,
	);
	const [format, setFormat] = useState<(typeof offer.formats)[number]>(
		offer.formats.find((s) => s.id === initial.format) ?? offer.formats[0],
	);
	const [quantity, setQuantity] = useState(initial.quantity);
	const [frame, setFrame] = useState<Frame>("portrait");
	const checkout = useRef<HTMLDialogElement>(null);
	const delivery = offer.fulfilment[0];
	const total = quantity === 2 ? format.duoPrice : format.price;
	const selection: Selection = {
		format: format.id,
		quantity,
		shade: shade.id,
		secondShade: quantity === 2 ? second?.id : undefined,
	};
	const demo = shop?.mode === "demo";
	const [previewSecond, setPreviewSecond] = useState(false);

	return (
		<div
			id="choix"
			className="container-luxe grid items-start gap-2 pt-21 pb-10 sm:pt-26 md:grid-cols-[1.08fr_1fr] md:gap-[5%] md:pt-32 md:pb-18 lg:gap-[7%] lg:pt-36 xl:pt-39"
		>
			<Lookbook
				offer={offer}
				frame={frame}
				onChange={setFrame}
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
				<fieldset className="mt-4 min-w-0 md:mt-6">
					<legend className="mb-2 text-sm font-semibold text-royal">
						Votre formule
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
									onChange={() => {
										setFormat(item);
										setFrame(item.id);
									}}
								/>
								<span className="block h-full rounded-2xl border border-royal/20 bg-ivory/60 px-3 py-2.5 text-royal transition-colors duration-500 hover:border-royal peer-checked:border-royal peer-checked:bg-ivory peer-checked:ring-1 peer-checked:ring-royal peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 sm:px-4 md:max-lg:px-3 lg:py-3">
									<span className="flex items-center justify-between gap-1 text-[.825rem] font-semibold max-[365px]:text-xs lg:text-sm">
										{item.title}
										{item === format && (
											<Check
												aria-hidden="true"
												size={16}
												strokeWidth={2.3}
												className="shrink-0 text-royal max-[365px]:hidden"
											/>
										)}
									</span>
									<span className="mt-0.5 block text-xs text-slate-ink lg:text-sm">
										{price(item.price)}
									</span>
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
									setQuantity(n);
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
				<div className="requires-script mt-4 md:mt-5">
					{shop ? (
						<Button
							type="button"
							size="lg"
							className="w-full gap-2 px-3 max-[365px]:text-[.65rem] sm:px-4"
							onClick={() => checkout.current?.showModal()}
							icon={<ArrowRight size={18} />}
						>
							<OrderLabel amount={total} />
						</Button>
					) : (
						<Button
							size="lg"
							className="w-full"
							external
							href={waLink(
								`Bonjour Cynthia, pouvez-vous me confirmer la disponibilité et le tarif pour ${quantity} × ${format.title} en ${shade.label}${quantity === 2 && second ? ` et ${second.label}` : ""} ?`,
							)}
							icon={<ArrowRight size={18} />}
						>
							Vérifier la disponibilité
						</Button>
					)}
				</div>
				<noscript>
					<p>
						Pour vérifier les teintes et les prix, appelez Cynthia au{" "}
						<a className="underline" href={`tel:${site.phoneRaw}`}>
							{site.phone}
						</a>
						.
					</p>
				</noscript>
				<div className="mt-3 space-y-1.5 text-center text-[.8rem] leading-relaxed">
					<p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-royal">
						<Truck size={16} aria-hidden="true" />
						{delivery.payment}
						<span>
							· {delivery.estimated ? "Frais estimés" : "Frais"}{" "}
							{price(delivery.fee)}
						</span>
					</p>
					<p>
						{shop?.mode === "whatsapp"
							? "Finalisation sur WhatsApp · Stock à confirmer."
							: "Retrait possible à Makepe. Stock à confirmer."}
					</p>
					{demo && (
						<p className="font-medium text-bronze">
							Démonstration · Aucun achat réel
						</p>
					)}
				</div>
				<CopyProductLink slug={offer.slug} selection={selection} />
				{shop && (
					<Checkout
						dialog={checkout}
						shop={shop}
						offer={offer}
						selection={selection}
					/>
				)}
			</div>
		</div>
	);
}
