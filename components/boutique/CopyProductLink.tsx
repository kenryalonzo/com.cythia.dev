"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState } from "react";
import { selectionLink } from "@/lib/boutique/links";
import type { Selection } from "@/lib/boutique/model";

export function CopyProductLink({
	slug,
	selection,
}: {
	slug: string;
	selection: Selection;
}) {
	const [copied, setCopied] = useState("");
	const [fallback, setFallback] = useState("");
	const product = selectionLink(slug, {});
	const selected = selectionLink(slug, selection);

	async function copy(url: string) {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(url);
			setFallback("");
		} catch {
			setCopied("");
			setFallback(url);
		}
	}

	return (
		<div className="requires-script mt-1 text-center text-xs">
			<div className="flex flex-wrap items-center justify-center gap-x-5 text-royal">
				{[
					{ url: product, icon: Link2, label: "Copier le lien du produit" },
					{ url: selected, icon: Share2, label: "Copier ma sélection" },
				].map(({ url, icon: Icon, label }) => (
					<button
						key={label}
						type="button"
						className="inline-flex min-h-11 items-center gap-1.5 font-medium hover:underline hover:underline-offset-4"
						onClick={() => copy(url)}
					>
						{copied === url ? (
							<Check size={15} aria-hidden="true" />
						) : (
							<Icon size={15} aria-hidden="true" />
						)}
						<span aria-live="polite">
							{copied === url ? "Lien copié" : label}
						</span>
					</button>
				))}
			</div>
			{(fallback === product || fallback === selected) && (
				<p
					className="select-all wrap-anywhere rounded-xl bg-ivory p-2"
					role="status"
				>
					{fallback}
				</p>
			)}
		</div>
	);
}
