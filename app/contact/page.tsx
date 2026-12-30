import { ArrowDownRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { ContactSection } from "@/components/ContactForm";
import { MapLocationSection } from "@/components/MapLocationSection";
import { PageSchema } from "@/components/PageSchema";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { pageMetadata } from "@/lib/seo";
import { site, waLink } from "@/lib/site";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
	return (
		<>
			<div className="hero-paper relative isolate overflow-hidden pt-28 pb-16 md:pt-36 lg:py-40">
				<Image
					alt=""
					fill
					src="/assets/images/left-image-effect.webp"
					sizes="100vw"
					className="-z-10 object-cover opacity-40"
					priority
				/>
				<div className="container-luxe grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[6%]">
					<div>
						<p className="eyebrow">Contact · Douala</p>
						<h1 className="mt-5 text-[clamp(2.65rem,5.2vw,5.2rem)] leading-[1.08]">
							Prenons <em className="inline-block">rendez-vous.</em>
						</h1>
						<p className="mt-6 max-w-md text-pretty">
							Un premier soin, une question sur les tarifs ou une formation à
							Makepe&nbsp;? Contactez directement l’institut ou préparez votre
							message.
						</p>
						<address className="mt-6 flex flex-col items-start gap-1 text-base text-royal not-italic">
							<a
								href={`tel:${site.phoneRaw}`}
								className="inline-flex min-h-11 items-center gap-3 hover:underline underline-offset-4"
							>
								<Phone size={19} strokeWidth={1.6} aria-hidden="true" />
								{site.phone}
							</a>
							<a
								href={waLink()}
								className="inline-flex min-h-11 items-center gap-3 hover:underline underline-offset-4"
							>
								<WhatsAppIcon className="-ml-0.5 size-6" />
								Écrire sur WhatsApp
							</a>
							<a
								href={`mailto:${site.email}`}
								className="inline-flex min-h-11 max-w-full items-center gap-3 wrap-anywhere max-[360px]:text-sm hover:underline underline-offset-4"
							>
								<Mail
									className="shrink-0"
									size={19}
									strokeWidth={1.6}
									aria-hidden="true"
								/>
								{site.email}
							</a>
						</address>
						<a href="#itineraire" className="text-link mt-5">
							Accès et horaires <ArrowDownRight aria-hidden="true" size={18} />
						</a>
					</div>
					<ContactSection />
				</div>
			</div>
			<MapLocationSection />
			<PageSchema route="/contact" />
		</>
	);
}
