"use client";

import { Check, Link2 } from "lucide-react";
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
	const url = selectionLink(slug, selection);
	const [copied, setCopied] = useState("");
	const [fallback, setFallback] = useState("");
	async function copy() {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(url);
			setFallback("");
		} catch {
			setFallback(url);
		}
	}
	return (
		<div className="requires-script text-center text-xs">
			<button
				type="button"
				className="inline-flex min-h-11 items-center gap-2 font-medium text-royal hover:underline hover:underline-offset-4"
				onClick={copy}
			>
				{copied === url ? (
					<Check size={16} aria-hidden="true" />
				) : (
					<Link2 size={16} aria-hidden="true" />
				)}
				<span aria-live="polite">
					{copied === url ? "Lien copié" : "Copier le lien de ma sélection"}
				</span>
			</button>
			{fallback === url && (
				<label className="field">
					Lien à copier
					<input
						readOnly
						value={url}
						onFocus={(event) => event.currentTarget.select()}
					/>
				</label>
			)}
		</div>
	);
}
