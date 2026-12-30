import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Le dessin occupe le centre du plan de travail carré du logo. */
export function Brand({ className }: { className?: string }) {
	return (
		<Link
			href="/"
			prefetch={false}
			aria-label={`${site.brand}, accueil`}
			className={cn(
				"relative block aspect-[1.62] w-24 shrink-0 overflow-hidden",
				className,
			)}
		>
			<Image
				src="/cynthia-logo.svg"
				alt={site.brand}
				fill
				unoptimized
				loading="eager"
				className="scale-[1.51] object-cover object-[center_43%]"
			/>
		</Link>
	);
}

export function Lotus({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 68 50"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.45"
			strokeLinejoin="round"
			strokeLinecap="round"
			className={className}
		>
			<path d="M34 44C22 32 22 18 34 3c12 15 12 29 0 41Z" />
			<path d="M34 44C16 41 10 26 11 11c7 2 12 5 15 10m8 23c18-3 24-18 23-33-7 2-12 5-15 10" />
			<path d="M34 44C19 48 7 38 2 24c4 0 8 1 12 3m20 17c15 4 27-6 32-20-4 0-8 1-12 3M34 42V21" />
		</svg>
	);
}
