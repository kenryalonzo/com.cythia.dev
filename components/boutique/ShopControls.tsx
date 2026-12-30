"use client";

import { type ReactNode, useEffect, useState } from "react";
import { price } from "@/lib/treatments";

// Sur réseau lent, les prix et les images arrivent avant les gestionnaires
// d’événements. Éviter qu’un choix effectué trop tôt soit perdu.
export function ShopControls({ children }: { children: ReactNode }) {
	const [ready, setReady] = useState(false);
	useEffect(() => setReady(true), []);

	return (
		<fieldset
			className="group/shop hero-paper min-w-0 disabled:[&_button]:cursor-progress disabled:[&_label]:cursor-progress"
			disabled={!ready}
			aria-busy={!ready}
			aria-label="Sélection et commande"
		>
			{children}
		</fieldset>
	);
}

export function OrderLabel({ amount }: { amount: number }) {
	return (
		<>
			<span className="hidden group-disabled/shop:inline">Chargement…</span>
			<span className="group-disabled/shop:hidden">Passer commande</span>
			<span aria-live="polite">· {price(amount)}</span>
		</>
	);
}
