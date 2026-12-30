"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { locationQuery, mapLink, openingHours, site } from "@/lib/site";

export function MapLocationSection() {
	const [showMap, setShowMap] = useState(false);

	return (
		<section className="section-space bg-ivory" id="itineraire">
			<div className="container-luxe grid items-center gap-9 md:grid-cols-[0.85fr_1.15fr] md:gap-[7%]">
				<div>
					<p className="eyebrow">Accès et horaires</p>
					<h2 className="section-title mt-4">
						Venir <em>à l’institut.</em>
					</h2>
					<address className="mt-6 not-italic">
						{site.address}
						<br />
						{site.city}, Cameroun
					</address>
					<p className="mt-4">
						{openingHours}
						<br />
						Fermé le dimanche
					</p>
					<a href={mapLink} className="text-link mt-6">
						Itinéraire Google Maps <ArrowUpRight aria-hidden="true" size={18} />
					</a>
				</div>
				<div className="relative isolate h-80 overflow-hidden rounded-3xl bg-cream md:h-98">
					{showMap ? (
						<iframe
							title="Emplacement de Cynthia Cosmétique à Douala"
							src={`https://maps.google.com/maps?q=${locationQuery}&z=16&output=embed`}
							className="h-full w-full border-0"
							referrerPolicy="no-referrer"
							allowFullScreen
						/>
					) : (
						<div className="flex h-full items-end justify-center px-4 pb-8">
							<Image
								fill
								src="/assets/images/bureau-cynthia.webp"
								className="-z-10 object-cover object-[50%_57%]"
								alt="Accueil de l’institut"
								sizes="(min-width:1280px) 640px, (min-width:768px) 55vw, 92vw"
							/>
							<Button
								type="button"
								className="requires-script"
								onClick={() => setShowMap(true)}
								icon={<MapPin size={18} />}
							>
								Afficher Google Maps
							</Button>
						</div>
					)}
				</div>
			</div>
		</section>
	);
}
