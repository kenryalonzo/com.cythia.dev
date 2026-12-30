import { Truck } from "lucide-react";
import { CopyProductLink } from "@/components/boutique/CopyProductLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
	displayedSelection,
	type Product,
	price,
	type Selection,
} from "@/lib/boutique/model";
import { productMessage } from "@/lib/boutique/whatsapp";
import { waLink } from "@/lib/site";

export function ProductContact({
	offer,
	choice,
}: {
	offer: Product;
	choice: Partial<Selection>;
}) {
	const selection = displayedSelection(offer, choice);
	const format =
		offer.formats.find((f) => f.id === selection.format) ?? offer.formats[0];
	const duo = selection.quantity === 2 && format.duoPrice !== undefined;
	const delivery = offer.fulfilment[0];
	const message = productMessage(offer, choice);

	return (
		<div className="mt-4 md:mt-5">
			<div className="product-chat flex items-center justify-between gap-3 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-30 max-md:border-t max-md:border-royal/10 max-md:bg-ivory max-md:px-5 max-md:pt-3 max-md:pb-[calc(.75rem+env(safe-area-inset-bottom))] max-[365px]:gap-2 max-[365px]:px-3 md:border-t md:border-gold-deep/30 md:pt-4">
				<p
					className="shrink-0 leading-tight text-royal"
					aria-live="polite"
					aria-atomic="true"
				>
					<span className="block text-xs text-slate-ink">
						{duo ? format.duo : format.unit}
					</span>
					<strong className="mt-0.5 block text-base font-semibold tracking-tight tabular-nums max-[365px]:text-sm lg:text-xl">
						{price(duo ? format.duoPrice : format.price)}
					</strong>
				</p>
				<a
					href={waLink(message)}
					rel="noreferrer"
					className="inline-flex min-h-13 grow items-center justify-center gap-1.5 rounded-full bg-gold px-2 py-3 text-center text-[.68rem] leading-snug font-semibold uppercase tracking-[.045em] text-royal shadow-gold transition duration-500 ease-luxe hover:scale-[1.02] hover:bg-gold-warm active:scale-[.98] max-[365px]:text-[.61rem] sm:max-w-92 sm:gap-2.5 sm:text-xs md:max-lg:gap-1 md:max-lg:text-[.63rem] lg:min-h-14"
				>
					<WhatsAppIcon className="size-6 shrink-0" />
					Commander sur WhatsApp
				</a>
			</div>
			<div className="space-y-1.5 text-center text-[.8rem] leading-relaxed md:mt-4">
				<p>Discutez du prix et de la livraison avec Cynthia.</p>
				<p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-royal">
					<Truck size={16} aria-hidden="true" />
					{delivery.payment}
					<span>
						· {delivery.estimated ? "Frais estimés" : "Frais"}{" "}
						{price(delivery.fee)}
					</span>
				</p>
			</div>
			<CopyProductLink slug={offer.slug} selection={selection} />
		</div>
	);
}
