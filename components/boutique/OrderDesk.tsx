"use client";

import { useRef, useState } from "react";
import { type OrderRecord, states } from "@/lib/boutique/model";
import { price } from "@/lib/treatments";

const endpoint = "/api/gestion/commandes";
const date = new Intl.DateTimeFormat("fr-FR", {
	dateStyle: "medium",
	timeStyle: "short",
	timeZone: "Africa/Douala",
});
type Result = { orders: OrderRecord[]; demo: boolean };

function FollowUp({ order }: { order: OrderRecord }) {
	const message = `Bonjour, c’est Cynthia Cosmétique à Douala. Merci pour votre commande ${order.reference} de ${order.product} (${order.quantity} × ${order.pack}${order.shade ? `, ${order.shade}` : ""}). ${order.addressRequired ? "Pour organiser la livraison, pouvez-vous me préciser un repère et vos disponibilités ?" : "Quel créneau vous conviendrait pour le retrait à Makepe ?"} Je vous confirme le stock et le montant avant la remise.`;
	if (order.demo)
		return (
			<details className="mt-4 text-sm">
				<summary className="text-link">Exemple de relance</summary>
				<p className="mt-2">{message}</p>
			</details>
		);
	return (
		<>
			<p className="mt-3 text-sm text-bronze">
				{order.alerts
					? `Alertes à l’institut · WhatsApp ${order.alerts.whatsapp} · E-mail ${order.alerts.email}`
					: "Envoi des alertes à vérifier"}
			</p>
			<div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
				<a
					href={`https://wa.me/${order.phone.slice(1)}?text=${encodeURIComponent(message)}`}
					target="_blank"
					rel="noopener noreferrer"
					className="text-link"
				>
					Relancer sur WhatsApp
				</a>
				<a href={`tel:${order.phone}`} className="text-link">
					Appeler
				</a>
			</div>
		</>
	);
}

export function OrderDesk() {
	const key = useRef("");
	const [result, setResult] = useState<Result | null>(null);
	const [error, setError] = useState("");
	const [page, setPage] = useState(0);
	const [busy, setBusy] = useState(false);

	function reset() {
		key.current = "";
		setResult(null);
		setPage(0);
		setError("");
	}

	async function refresh(
		index: number,
		change?: { reference: string; state: string },
	) {
		setBusy(true);
		setError("");
		const headers = {
			Authorization: `Bearer ${key.current}`,
			"Content-Type": "application/json",
		};
		try {
			if (change) {
				const update = await fetch(endpoint, {
					method: "PATCH",
					headers,
					body: JSON.stringify(change),
				});
				if (!update.ok)
					throw new Error("Modification refusée. Actualisez les commandes.");
			}
			const response = await fetch(`${endpoint}?page=${index}`, {
				headers,
				cache: "no-store",
			});
			if (response.status === 401) {
				reset();
				setError("Accès refusé. Vérifiez la clé de l’institut.");
				return;
			}
			if (!response.ok) throw new Error("Suivi indisponible.");
			setResult(await response.json());
			setPage(index);
		} catch {
			setError(
				"Impossible de vérifier les commandes. Réessayez dans un instant.",
			);
		} finally {
			setBusy(false);
		}
	}

	return (
		<div className="mt-8 text-base">
			{error && (
				<p className="my-4 text-royal" role="alert">
					{error}
				</p>
			)}
			{!result ? (
				<form
					method="post"
					className="requires-script max-w-sm"
					onSubmit={(event) => {
						event.preventDefault();
						key.current = String(
							new FormData(event.currentTarget).get("key") ?? "",
						).trim();
						refresh(0);
					}}
				>
					<label className="field">
						Clé d’accès de l’institut
						<input
							name="key"
							required
							type="password"
							autoComplete="current-password"
						/>
					</label>
					<button className="text-link mt-5" disabled={busy} type="submit">
						Voir les commandes
					</button>
				</form>
			) : (
				<>
					{result.demo && (
						<p className="text-bronze">
							Démonstration · Toutes les commandes sont fictives.
						</p>
					)}
					<div className="my-5 flex flex-wrap justify-between gap-4">
						<button
							type="button"
							disabled={busy}
							className="text-link"
							onClick={() => refresh(page)}
						>
							Actualiser
						</button>
						<button
							type="button"
							disabled={busy}
							className="text-link"
							onClick={reset}
						>
							Déconnexion
						</button>
					</div>
					{!result.orders.length && <p>Aucune commande sur cette page.</p>}
					<div className="grid gap-4" aria-busy={busy}>
						{result.orders.map((order) => (
							<article
								key={order.reference}
								className="rounded-2xl border border-gold-deep/30 bg-ivory p-5 sm:p-7"
							>
								<div className="flex flex-wrap items-center justify-between gap-2">
									<h2 className="font-sans text-sm font-semibold">
										{order.reference}
									</h2>
									<time className="text-sm" dateTime={order.created}>
										{date.format(new Date(order.created))}
									</time>
								</div>
								<p className="mt-5 wrap-anywhere font-medium text-royal">
									{order.name} ·{" "}
									{order.demo ? (
										order.phone
									) : (
										<a href={`tel:${order.phone}`} className="underline">
											{order.phone}
										</a>
									)}
								</p>
								<p>
									{order.quantity} × {order.product}{" "}
									{order.shade && `· ${order.shade}`} · {order.pack}
								</p>
								<p className="wrap-anywhere">
									{order.delivery} {order.address && `· ${order.address}`}
								</p>
								<p>
									{order.estimated && "Total estimé · "}
									{price(order.total)} · {order.payment}
								</p>
								<FollowUp order={order} />
								{(order.source || order.campaign) && (
									<p className="mt-3 wrap-anywhere text-sm">
										{[order.source, order.campaign].filter(Boolean).join(" · ")}
									</p>
								)}
								<label className="field mt-4 max-w-xs">
									Statut
									<select
										value={order.state}
										disabled={busy}
										onChange={(event) =>
											refresh(page, {
												reference: order.reference,
												state: event.target.value,
											})
										}
									>
										{states.map((state) => (
											<option key={state}>{state}</option>
										))}
									</select>
								</label>
							</article>
						))}
					</div>
					<div className="mt-6 flex justify-between">
						{page > 0 && (
							<button
								type="button"
								className="text-link"
								disabled={busy}
								onClick={() => refresh(page - 1)}
							>
								Précédentes
							</button>
						)}
						{result.orders.length === 25 && (
							<button
								type="button"
								className="text-link ml-auto"
								disabled={busy}
								onClick={() => refresh(page + 1)}
							>
								Suivantes
							</button>
						)}
					</div>
				</>
			)}
		</div>
	);
}
