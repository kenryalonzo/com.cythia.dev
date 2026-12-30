"use client";

import { ArrowLeft, ArrowRight, Check, Copy, X } from "lucide-react";
import {
	type FormEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
	type Product,
	type Purchase,
	phonePattern,
	quote,
	type Receipt,
	type Selection,
	type Shop,
	sampleContact,
} from "@/lib/boutique/model";
import { conversationReference, orderMessage } from "@/lib/boutique/whatsapp";
import { site, waLink } from "@/lib/site";
import { price } from "@/lib/treatments";

type Props = {
	dialog: RefObject<HTMLDialogElement | null>;
	shop: Shop;
	offer: Product;
	selection: Selection;
};

type Summary = NonNullable<ReturnType<typeof quote>>;
function Total({ detail }: { detail: Summary }) {
	return (
		<dl
			aria-live="polite"
			className="space-y-1.5 rounded-2xl bg-cream px-4 py-3 text-sm"
		>
			<div className="flex justify-between gap-4">
				<dt>
					{detail.quantity} × {detail.pack}
					{detail.shade && ` · ${detail.shade}`}
				</dt>
				<dd className="shrink-0">{price(detail.subtotal)}</dd>
			</div>
			<div className="flex justify-between gap-4">
				<dt>
					{detail.delivery}
					{detail.estimated && " (estimation)"}
				</dt>
				<dd className="shrink-0">
					{detail.fee ? price(detail.fee) : "Sans frais"}
				</dd>
			</div>
			<div className="flex justify-between gap-4 border-t border-royal/15 pt-3 text-lg font-semibold text-royal">
				<dt>{detail.estimated ? "Total estimé" : "Total"}</dt>
				<dd>{price(detail.total)}</dd>
			</div>
		</dl>
	);
}

function Confirmation({
	order,
	message,
	manual,
}: {
	order: Receipt;
	message: string;
	manual: boolean;
}) {
	const [copyStatus, setCopyStatus] = useState("");
	async function copy() {
		try {
			await navigator.clipboard.writeText(message);
			setCopyStatus("Message copié.");
		} catch {
			setCopyStatus("Sélectionnez le texte ci-dessous pour le copier.");
		}
	}
	return (
		<div className="grid gap-4">
			<p className="flex items-center gap-2 text-sm font-semibold text-royal">
				{manual ? (
					<WhatsAppIcon className="size-5" />
				) : (
					<Check size={18} aria-hidden="true" />
				)}
				Référence {order.reference}
			</p>
			{order.demo ? (
				<p className="text-base">
					Essai sans envoi. En boutique, WhatsApp s’ouvre avec le récapitulatif
					à envoyer à Cynthia.
				</p>
			) : (
				<>
					<p className="text-base">
						{manual
							? "Dans WhatsApp, appuyez sur « Envoyer » pour transmettre votre demande à Cynthia."
							: "Votre demande est enregistrée. Envoyez aussi le récapitulatif dans WhatsApp pour poursuivre avec Cynthia."}
					</p>
					<a
						href={waLink(message)}
						rel="noreferrer"
						className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-4 text-sm font-semibold text-royal hover:bg-gold-warm"
					>
						<WhatsAppIcon className="size-5" />
						Ouvrir WhatsApp
					</a>
					<details className="text-sm">
						<summary className="font-semibold text-royal underline underline-offset-4">
							WhatsApp ne s’ouvre pas ?
						</summary>
						<p className="mt-3">
							Copiez ce message et envoyez-le au {site.phone}, ou{" "}
							<a href={`tel:${site.phoneRaw}`} className="underline">
								appelez l’institut
							</a>
							.
						</p>
						<button type="button" className="text-link mt-2" onClick={copy}>
							<Copy size={15} aria-hidden="true" /> Copier le message
						</button>
						<p role="status">{copyStatus}</p>
						<p className="mt-2 select-text whitespace-pre-line wrap-anywhere rounded-xl border border-royal/20 p-3">
							{message}
						</p>
					</details>
				</>
			)}
			<Total detail={order} />
			<div className="space-y-1.5 text-sm">
				<p className="font-semibold text-royal">{order.payment}</p>
				<p>{order.followUp}</p>
				<p>{order.info}</p>
			</div>
		</div>
	);
}

export function Checkout({ dialog, shop, selection, offer }: Props) {
	const { mode } = shop;
	const demo = mode === "demo";
	const manual = mode === "whatsapp";
	const [message, setMessage] = useState("");
	const [delivery, setDelivery] = useState<string>(offer.fulfilment[0].id);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	const [order, setOrder] = useState<Receipt | null>(null);
	const requestId = useRef("");
	const pending = useRef(false);
	const title = useRef<HTMLHeadingElement>(null);
	const summary = quote(offer, { ...selection, delivery });
	const example = demo ? sampleContact : undefined;
	useEffect(() => {
		if (order && dialog.current?.open) {
			dialog.current.scrollTop = 0;
			title.current?.focus({ preventScroll: true });
		}
	}, [order, dialog]);

	function close() {
		if (pending.current) return;
		dialog.current?.close();
	}
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!summary || pending.current) return;
		const form = new FormData(event.currentTarget);
		const contact = {
			name: example?.name ?? String(form.get("name") ?? "").trim(),
			phone: example?.phone ?? String(form.get("phone") ?? "").trim(),
			address: summary.addressRequired
				? (example?.address ?? String(form.get("address") ?? "").trim())
				: "",
		};
		function handoff(receipt: Receipt) {
			setOrder(receipt);
			if (receipt.demo) return;
			const text = orderMessage(receipt, contact);
			setMessage(text);
			// Navigation dans le même onglet, y compris depuis le navigateur de Facebook.
			// Conserver un lien et le texte à copier si l’application ne prend pas le relais.
			try {
				window.location.assign(waLink(text));
			} catch {
				return;
			}
		}
		if (manual) {
			handoff({ ...summary, demo: false, reference: conversationReference() });
			return;
		}
		const tag = new URLSearchParams(window.location.search);
		pending.current = true;
		setBusy(true);
		setError("");
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 12000);
		try {
			requestId.current ||= crypto.randomUUID();
			const data: Purchase = {
				requestId: requestId.current,
				productId: offer.id,
				...selection,
				delivery,
				mode,
				version: offer.version,
				total: summary.total,
				...contact,
				source: tag.get("utm_source") ?? "",
				campaign: tag.get("utm_campaign") ?? "",
			};
			const response = await fetch("/api/commandes", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(data),
				signal: controller.signal,
				referrerPolicy: "no-referrer",
			});
			const result = await response.json();
			if (!response.ok || !result.reference || result.demo !== demo) {
				setError(
					result.error || "Enregistrement impossible. Merci de réessayer.",
				);
				return;
			}
			handoff(result);
		} catch {
			setError(
				"La connexion a été interrompue. Réessayez ici avec les mêmes informations pour éviter un doublon.",
			);
		} finally {
			clearTimeout(timeout);
			pending.current = false;
			setBusy(false);
		}
	}

	if (!summary) return null;
	return (
		<dialog
			ref={dialog}
			aria-labelledby="titre-commande"
			onCancel={(event) => {
				if (pending.current) event.preventDefault();
			}}
			onClose={() => {
				if (order) {
					setOrder(null);
					setMessage("");
					requestId.current = "";
				}
			}}
			className="shop-sheet fixed inset-x-0 bottom-0 top-auto mx-auto mt-auto mb-0 rounded-t-3xl bg-ivory text-slate-ink shadow-lift backdrop:bg-cream/85 backdrop:backdrop-blur-sm sm:inset-0 sm:m-auto sm:rounded-3xl"
		>
			<div className="flex items-start justify-between gap-2 px-5 pt-4 pb-2 sm:px-8 sm:pt-6">
				<div>
					<p className="eyebrow">
						{demo ? "Essai · Aucun achat réel" : "Cynthia Cosmétique"}
					</p>
					<h2
						id="titre-commande"
						ref={title}
						tabIndex={-1}
						className="mt-1 text-balance text-[clamp(1.7rem,5vw,2.2rem)] outline-none"
					>
						{order
							? demo
								? "Commande simulée"
								: manual
									? "Message prêt"
									: "Commande reçue"
							: "Votre commande"}
					</h2>
				</div>
				<button
					type="button"
					disabled={busy}
					aria-label="Fermer la commande"
					onClick={close}
					className="circle-button shrink-0"
				>
					<X size={20} aria-hidden="true" />
				</button>
			</div>
			{order ? (
				<div className="px-5 pb-7 sm:px-8">
					<Confirmation order={order} message={message} manual={manual} />
					<button type="button" onClick={close} className="text-link mt-6">
						<ArrowLeft size={16} aria-hidden="true" />
						Retour à la boutique
					</button>
				</div>
			) : (
				<form method="post" onSubmit={submit} aria-busy={busy}>
					<fieldset
						disabled={busy}
						className="grid min-w-0 gap-2 px-5 sm:gap-2.5 sm:px-8"
					>
						<legend className="sr-only">Coordonnées et mode de remise</legend>
						<div className="flex items-center justify-between gap-2 text-sm text-royal">
							<span>{offer.name}</span>
							<button
								onClick={close}
								type="button"
								className="min-h-7 underline underline-offset-4"
							>
								Modifier
							</button>
						</div>
						<label className="field">
							Nom complet
							<input
								required
								type="text"
								name="name"
								autoComplete={demo ? "off" : "name"}
								minLength={2}
								maxLength={80}
								pattern=".*\S.*\S.*"
								title="Indiquez au moins deux caractères."
								defaultValue={example?.name}
							/>
						</label>
						<label className="field">
							Téléphone au Cameroun
							<input
								required
								name="phone"
								type="tel"
								inputMode="tel"
								autoComplete={demo ? "off" : "tel"}
								maxLength={24}
								placeholder="+237 6XX XX XX XX"
								pattern={phonePattern}
								title="Saisissez les neuf chiffres de votre numéro, avec ou sans +237."
								defaultValue={example?.phone}
							/>
						</label>
						{offer.fulfilment.length > 1 && (
							<label className="field">
								Mode de remise
								<select
									name="delivery"
									value={delivery}
									onChange={(event) => setDelivery(event.target.value)}
								>
									{offer.fulfilment.map((method) => (
										<option key={method.id} value={method.id}>
											{method.title}
										</option>
									))}
								</select>
							</label>
						)}
						{summary.addressRequired && (
							<label className="field">
								Quartier ou lieu de livraison
								<input
									name="address"
									required
									type="text"
									minLength={4}
									pattern=".*\S.{2,}\S.*"
									title="Indiquez le quartier et un repère."
									maxLength={180}
									placeholder="Ex. Bonamoussadi, près du marché"
									autoComplete={demo ? "off" : "street-address"}
									defaultValue={example?.address}
								/>
							</label>
						)}
						<p className="text-[.81rem] leading-relaxed">{summary.info}</p>
						<Total detail={summary} />
						{!demo && (
							<p className="text-[.81rem] leading-relaxed">
								{manual
									? "WhatsApp s’ouvrira avec vos coordonnées et ce récapitulatif. Appuyez sur « Envoyer » pour les transmettre à Cynthia."
									: "Votre demande sera enregistrée et transmise à l’institut pour le suivi. WhatsApp s’ouvrira avec vos coordonnées et le récapitulatif à envoyer."}
							</p>
						)}
					</fieldset>
					<div className="px-5 py-3 sm:px-8">
						{error && (
							<p
								role="alert"
								className="mb-4 rounded-xl border border-royal/40 p-3 text-sm font-medium text-royal"
							>
								{error}
							</p>
						)}
						<button
							type="submit"
							disabled={busy}
							className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-3 py-4 text-xs font-semibold uppercase tracking-[.06em] text-royal hover:bg-gold-warm disabled:cursor-wait"
						>
							{busy
								? "Enregistrement…"
								: demo
									? "Simuler la commande"
									: "Continuer sur WhatsApp"}
							{demo ? (
								<ArrowRight size={18} aria-hidden="true" />
							) : (
								<WhatsAppIcon className="size-5" />
							)}
						</button>
						<p className="mt-1.5 text-center text-[.8rem]">{summary.payment}</p>
					</div>
				</form>
			)}
		</dialog>
	);
}
