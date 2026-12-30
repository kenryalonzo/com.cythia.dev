"use client";

import { Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/Brand";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navLinks, productPath, site, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
	const pathname = usePathname();
	const boutique = pathname.startsWith("/produits/");
	function active(href: string) {
		return href === productPath ? boutique : pathname === href;
	}
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const menu = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const update = () => setScrolled(window.scrollY > 24);
		const media = window.matchMedia("(min-width: 64rem)");
		const close = () => menu.current?.close();
		update();
		window.addEventListener("scroll", update, { passive: true });
		media.addEventListener("change", close);
		return () => {
			window.removeEventListener("scroll", update);
			media.removeEventListener("change", close);
		};
	}, []);

	return (
		<header
			className={cn(
				"fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-500 ease-luxe",
				scrolled
					? "border-royal/10 bg-ivory/95 backdrop-blur-lg"
					: "border-transparent bg-transparent",
			)}
		>
			<nav
				aria-label="Navigation principale"
				className={cn(
					"container-luxe flex items-center justify-between gap-3 transition-[height] duration-500 ease-luxe lg:grid lg:grid-cols-[1fr_auto_1fr]",
					scrolled ? "h-16 lg:h-20" : "h-19 lg:h-25",
				)}
			>
				<Brand
					className={cn(
						"transition-[width] duration-500 ease-luxe",
						scrolled ? "w-20 lg:w-24" : "w-22 lg:w-29",
					)}
				/>
				<ul className="hidden items-center gap-9 lg:flex xl:gap-12">
					{navLinks.map((link) => (
						<li key={link.href}>
							<Link
								prefetch={false}
								href={link.href}
								aria-current={active(link.href) ? "page" : undefined}
								className="group relative flex min-h-11 items-center text-[0.78rem] font-medium uppercase tracking-[0.08em] text-royal"
							>
								{link.label}
								<span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-gold-deep transition-transform duration-500 ease-luxe group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
							</Link>
						</li>
					))}
				</ul>
				<div className="flex items-center gap-2 lg:justify-self-end">
					{boutique ? (
						<a
							href={`tel:${site.phoneRaw}`}
							className="inline-flex min-h-11 items-center gap-2 rounded-full border border-royal/50 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-royal hover:bg-cream sm:px-6 sm:text-xs"
						>
							<Phone aria-hidden="true" size={16} /> Appeler
							<span className="sr-only"> l’institut</span>
						</a>
					) : (
						<Button
							href={waLink()}
							external
							variant="ghost"
							className="gap-2 border border-royal/60 px-4 text-[0.68rem] hover:border-royal hover:bg-royal hover:text-ivory sm:px-6 sm:text-xs lg:min-h-12"
						>
							<WhatsAppIcon className="size-5" /> Réserver
							<span className="sr-only">sur WhatsApp</span>
						</Button>
					)}
					<button
						type="button"
						className="requires-script flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 text-royal lg:hidden"
						aria-expanded={open}
						aria-controls="navigation-mobile"
						aria-haspopup="dialog"
						aria-label="Ouvrir le menu"
						onClick={() => {
							menu.current?.showModal();
							setOpen(true);
						}}
					>
						<span className="h-px w-6 bg-current" />
						<span className="h-px w-6 bg-current" />
					</button>
				</div>
				<noscript>
					<a
						href="#navigation-pied"
						className="p-2 text-sm text-royal lg:hidden"
					>
						Menu
					</a>
				</noscript>
			</nav>
			<dialog
				id="navigation-mobile"
				ref={menu}
				onClose={() => setOpen(false)}
				aria-label="Menu de navigation"
				className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-cream text-royal backdrop:bg-cream"
			>
				<div className="container-luxe flex min-h-full flex-col">
					<div className="flex h-19 items-center justify-between">
						<span className="eyebrow">Cynthia Cosmétique</span>
						<button
							type="button"
							aria-label="Fermer le menu"
							className="grid size-11 cursor-pointer place-items-center"
							onClick={() => menu.current?.close()}
						>
							<X strokeWidth={1.4} />
						</button>
					</div>
					<nav aria-label="Menu mobile" className="my-auto py-10">
						{navLinks.map((link, i) => (
							<Link
								key={link.href}
								href={link.href}
								prefetch={false}
								aria-current={active(link.href) ? "page" : undefined}
								onClick={() => menu.current?.close()}
								className="flex items-center gap-5 border-b border-gold-deep/35 py-5 font-display text-4xl aria-[current=page]:italic sm:text-5xl"
							>
								<span
									aria-hidden="true"
									className="font-sans text-xs text-bronze not-italic"
								>
									0{i + 1}
								</span>
								{link.label}
							</Link>
						))}
					</nav>
					<div className="pb-10">
						<Button
							href={waLink()}
							external
							size="lg"
							icon={<WhatsAppIcon className="size-5" />}
						>
							Réserver sur WhatsApp
						</Button>
						<p className="mt-5 text-sm text-slate-ink">
							{site.address}, {site.city}
						</p>
					</div>
				</div>
			</dialog>
		</header>
	);
}
