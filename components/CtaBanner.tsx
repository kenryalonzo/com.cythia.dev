import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, waLink } from "@/lib/site";

export function CtaBanner() {
	return (
		<section
			className="relative isolate overflow-hidden bg-cream py-16 md:py-24"
			id="contact"
		>
			<Image
				src="/assets/images/left-image-effect.webp"
				fill
				alt=""
				sizes="100vw"
				className="-z-10 object-cover object-center opacity-50"
			/>
			<Reveal className="container-luxe flex flex-wrap items-center justify-between gap-x-6 gap-y-9">
				<div>
					<p className="eyebrow">Makepe, Douala</p>
					<h2 className="section-title mt-4">
						Prenons <em>rendez-vous.</em>
					</h2>
					<a
						className="mt-5 inline-block text-lg text-royal hover:underline underline-offset-4"
						href={`tel:${site.phoneRaw}`}
					>
						{site.phone}
					</a>
				</div>
				<div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:flex-col">
					<Button
						external
						size="lg"
						href={waLink()}
						icon={<WhatsAppIcon className="size-5" />}
					>
						Réserver sur WhatsApp
					</Button>
					<Link
						className="text-link"
						prefetch={false}
						href="/contact#itineraire"
					>
						Accès et horaires <ArrowUpRight aria-hidden="true" size={18} />
					</Link>
				</div>
			</Reveal>
		</section>
	);
}
