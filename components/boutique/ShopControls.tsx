"use client";

import { type ReactNode, useEffect, useState } from "react";

// Le lien WhatsApp natif est immédiatement disponible, y compris sans JavaScript.
// Seules les options interactives attendent le chargement des scripts.
export function ShopControls({ children }: { children: ReactNode }) {
	const [ready, setReady] = useState(false);
	useEffect(() => setReady(true), []);
	return (
		<fieldset
			className="hero-paper min-w-0 disabled:[&_button]:cursor-progress disabled:[&_label]:cursor-progress"
			disabled={!ready}
			aria-label="Présentation et choix du produit"
		>
			{children}
		</fieldset>
	);
}
