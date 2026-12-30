import { Phone } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { navLinks, site } from "@/lib/site";
import "@/app/produits/[slug]/produit.css";

export function ShopLayout({
	children,
	section,
	graph,
}: {
	children: ReactNode;
	section: "produit" | "catalogue";
	graph: object;
}) {
	return (
		<div className="product-page">
			<a
				href={`#${section}`}
				className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-ivory focus:p-3"
			>
				{section === "produit" ? "Aller au produit" : "Aller au catalogue"}
			</a>
			<Navbar
				productBar={
					<>
						<a
							href="/"
							className="relative block h-14 w-21 overflow-hidden rounded-xl lg:h-16 lg:w-25"
							aria-label="Cynthia Cosmétique, accueil"
						>
							<Image
								alt=""
								src="/cynthia-logo.svg"
								unoptimized
								fill
								className="scale-[1.51] object-cover object-[center_43%]"
							/>
						</a>
						<nav
							className="hidden items-center gap-10 text-xs font-medium uppercase tracking-[0.08em] text-royal lg:flex"
							aria-label="Navigation principale"
						>
							{navLinks.map((item) => (
								<a
									key={item.href}
									href={item.href}
									className="py-3 hover:underline hover:underline-offset-8"
								>
									{item.label}
								</a>
							))}
						</nav>
						<a
							href={`tel:${site.phoneRaw}`}
							className="inline-flex min-h-11 items-center gap-2 rounded-full border border-royal/50 px-5 max-lg:ml-auto text-xs font-semibold uppercase tracking-[0.06em] text-royal hover:bg-gold-soft"
						>
							<Phone aria-hidden="true" size={16} /> Appeler
							<span className="sr-only"> l’institut</span>
						</a>
					</>
				}
			/>
			<main id={section} tabIndex={-1}>
				{children}
			</main>
			<footer className="container-luxe flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-royal">
				<a href="/" className="text-link">
					Cynthia Cosmétique
				</a>
				<p>
					{site.address}, {site.city}
				</p>
				<a href={`tel:${site.phoneRaw}`} className="py-3 font-semibold">
					{site.phone}
				</a>
			</footer>
			<script
				type="application/ld+json"
				/* biome-ignore lint/security/noDangerouslySetInnerHtml: JSON du catalogue, balises échappées */
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(graph).replaceAll("<", "\\u003c"),
				}}
			/>
		</div>
	);
}
