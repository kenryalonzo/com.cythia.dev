"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductContact } from "@/components/boutique/ProductContact";
import {
	displayedSelection,
	type Product,
	price,
	type Selection,
} from "@/lib/boutique/model";

// Une fiche standard n’a pas besoin des photos, de la simulation ou des textes des lentilles.
export function StandardProduct({
	offer,
	initial,
}: {
	offer: Product;

	initial: Partial<Selection>;
}) {
	const [choice, setChoice] = useState(initial);
	const selection = displayedSelection(offer, choice);
	const format =
		offer.formats.find((item) => item.id === selection.format) ??
		offer.formats[0];
	return (
		<section className="container-luxe grid items-center gap-8 pt-24 pb-16 sm:pt-32 md:grid-cols-2 md:gap-[7%] lg:pt-40">
			<div className="relative aspect-square overflow-hidden rounded-3xl bg-cream-deep">
				<Image
					src={offer.image}
					alt={offer.name}
					fill
					priority
					fetchPriority="high"
					sizes="(min-width:1280px) 560px, (min-width:768px) 45vw, 90vw"
					className="object-cover"
				/>
			</div>
			<div className="grid min-w-0 gap-5">
				<p className="eyebrow">{offer.brand}</p>
				<h1 className="text-[clamp(2rem,4.4vw,3.6rem)]">{offer.name}</h1>
				<p>{offer.description}</p>
				{offer.formats.length > 1 ? (
					<label className="field">
						Format
						<select
							value={selection.format}
							onChange={(e) =>
								setChoice({
									...choice,
									format: e.target.value,
									quantity: 1,
								})
							}
						>
							{offer.formats.map((item) => (
								<option key={item.id} value={item.id}>
									{item.title} · {price(item.price)}
								</option>
							))}
						</select>
					</label>
				) : (
					<p className="text-royal">
						{format.title} · {price(format.price)}
					</p>
				)}
				{offer.shades.length > 0 && (
					<label className="field">
						Teinte
						<select
							value={selection.shade}
							onChange={(e) => setChoice({ ...choice, shade: e.target.value })}
						>
							{offer.shades.map((item) => (
								<option key={item.id} value={item.id}>
									{item.label}
								</option>
							))}
						</select>
					</label>
				)}
				{format.duoPrice !== undefined && (
					<label className="field">
						Quantité
						<select
							value={selection.quantity}
							onChange={(e) =>
								setChoice({
									...choice,
									format: format.id,
									quantity: Number(e.target.value),
								})
							}
						>
							<option value="1">
								{format.unit} · {price(format.price)}
							</option>
							<option value="2">
								{format.duo} · {price(format.duoPrice)}
							</option>
						</select>
					</label>
				)}
				<ProductContact offer={offer} choice={choice} />
			</div>
		</section>
	);
}
