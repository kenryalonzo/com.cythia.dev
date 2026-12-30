import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/ui/Brand";
import { mapLink, navLinks, openingHours, site, waLink } from "@/lib/site";

const socials = [
	{
		name: "Instagram",
		href: site.instagram,
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="size-[1.15rem]"
				aria-hidden="true"
			>
				<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
			</svg>
		),
	},
	{
		name: "Facebook",
		href: site.facebook,
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="size-[1.15rem]"
				aria-hidden="true"
			>
				<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
			</svg>
		),
	},
	{
		name: "TikTok",
		href: site.tiktok,
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="size-[1.15rem]"
				aria-hidden="true"
			>
				<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
			</svg>
		),
	},
	{
		name: "LinkedIn",
		href: site.linkedin,
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="size-[1.15rem]"
				aria-hidden="true"
			>
				<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
			</svg>
		),
	},
];

export function Footer() {
	return (
		<footer className="border-t border-gold-deep/25 bg-ivory">
			<div className="container-luxe text-[0.94rem]">
				<div className="grid gap-x-8 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1.4fr_1.25fr] lg:py-20">
					<div>
						<Brand className="w-35" />
						<ul className="mt-4 -ml-3 flex">
							{socials.map(({ name, icon, href }) => (
								<li key={name}>
									<a
										aria-label={`${name} (nouvel onglet)`}
										className="grid size-11 place-items-center rounded-full text-royal transition-colors hover:bg-cream"
										href={href}
										target="_blank"
										rel="noopener noreferrer"
									>
										{icon}
									</a>
								</li>
							))}
						</ul>
					</div>
					<nav id="navigation-pied" aria-label="Pied de page">
						<h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em]">
							Explorer
						</h2>
						<ul className="space-y-2">
							{navLinks.map(({ label, href }) => (
								<li key={href}>
									<Link
										href={href}
										prefetch={false}
										className="inline-flex hover:text-royal hover:underline underline-offset-4"
									>
										{label}
									</Link>
								</li>
							))}
							<li>
								<Link
									href="/prestation#formations"
									prefetch={false}
									className="hover:text-royal hover:underline underline-offset-4"
								>
									Formations
								</Link>
							</li>
						</ul>
					</nav>
					<div>
						<h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em]">
							Nous retrouver
						</h2>
						<address className="not-italic">
							<a
								href={mapLink}
								className="block hover:text-royal hover:underline underline-offset-4"
							>
								{site.address}
								<br />
								{site.city}, Cameroun{" "}
								<ArrowUpRight className="inline" aria-hidden="true" size={15} />
							</a>
							<a
								className="mt-3 block hover:underline underline-offset-4"
								href={`tel:${site.phoneRaw}`}
							>
								{site.phone}
							</a>
							<a
								className="mt-1 block wrap-anywhere hover:underline underline-offset-4"
								href={`mailto:${site.email}`}
							>
								{site.email}
							</a>
						</address>
					</div>
					<div>
						<h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em]">
							Horaires
						</h2>
						<p>
							{openingHours}
							<br />
							Fermé le dimanche
						</p>
						<a href={waLink()} className="text-link mt-3">
							Écrire sur WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
						</a>
					</div>
				</div>
				<div className="flex items-center justify-between gap-4 border-t border-royal/10 py-6 text-xs">
					<p>
						© {new Date().getFullYear()} {site.brand}
					</p>
					<a
						href="#contenu"
						className="flex min-h-11 items-center gap-3 font-medium text-royal hover:underline underline-offset-4"
						aria-label="Retour en haut de page"
					>
						Haut de page <ArrowUp size={16} aria-hidden="true" />
					</a>
				</div>
			</div>
		</footer>
	);
}
