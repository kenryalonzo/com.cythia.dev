"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Checkout } from "@/components/boutique/Checkout";
import { CopyProductLink } from "@/components/boutique/CopyProductLink";
import { OrderLabel } from "@/components/boutique/ShopControls";
import { Button } from "@/components/ui/Button";
import type { Product, Selection, Shop } from "@/lib/boutique/model";
import { site, waLink } from "@/lib/site";
import { price } from "@/lib/treatments";

// Une fiche standard n’a pas besoin des photos, de la simulation ou des textes des lentilles.
export function StandardProduct({
	offer,
	shop,
	initial,
}: {
	offer: Product;
	shop: Shop | null;
	initial: Selection;
}) {
	const dialog = useRef<HTMLDialogElement>(null);
	const [selection, setSelection] = useState(initial);
	const format =
		offer.formats.find((item) => item.id === selection.format) ??
		offer.formats[0];
	const amount =
		selection.quantity === 2 ? (format.duoPrice ?? format.price) : format.price;
	const delivery = offer.fulfilment[0];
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
								setSelection({
									...selection,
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
							onChange={(e) =>
								setSelection({ ...selection, shade: e.target.value })
							}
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
								setSelection({ ...selection, quantity: Number(e.target.value) })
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
				{shop ? (
					<>
						<Button
							className="requires-script"
							size="lg"
							onClick={() => dialog.current?.showModal()}
							icon={<ArrowRight size={18} />}
						>
							<OrderLabel amount={amount} />
						</Button>
						{shop.mode === "demo" && (
							<p className="text-sm text-bronze">
								Démonstration · Aucun achat réel
							</p>
						)}
						<Checkout
							dialog={dialog}
							shop={shop}
							offer={offer}
							selection={selection}
						/>
					</>
				) : (
					<Button
						external
						href={waLink(
							`Bonjour Cynthia, avez-vous ce produit en stock ? ${offer.name}`,
						)}
					>
						Vérifier la disponibilité
					</Button>
				)}
				<p className="text-sm">
					{delivery.payment} · {delivery.title} ·{" "}
					{delivery.estimated ? "Frais estimés à " : ""}
					{price(delivery.fee)}
				</p>
				<CopyProductLink slug={offer.slug} selection={selection} />
				<noscript>
					<a className="text-link" href={`tel:${site.phoneRaw}`}>
						Appeler l’institut
					</a>
				</noscript>
			</div>
		</section>
	);
}
