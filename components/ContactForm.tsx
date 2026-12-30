"use client";

import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, waLink } from "@/lib/site";

const services = [
	"Soin du visage",
	"Microneedling",
	"Microblading",
	"Extensions de cils",
	"Beauté du regard",
	"Massage",
	"Épilation",
	"Formation professionnelle",
	"Conseil ou autre demande",
];

export function ContactSection() {
	const [preview, setPreview] = useState("");
	const [ready, setReady] = useState(false);
	const heading = useRef<HTMLHeadingElement>(null);
	const nameInput = useRef<HTMLInputElement>(null);
	const editing = useRef(false);

	useEffect(() => setReady(true), []);
	useEffect(() => {
		if (preview) {
			heading.current?.focus({ preventScroll: true });
			heading.current?.scrollIntoView({ block: "start" });
		} else if (editing.current) nameInput.current?.focus();
	}, [preview]);

	function prepare(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const value = (key: string) => String(data.get(key) ?? "").trim();
		setPreview(
			[
				`Bonjour Cynthia, je m’appelle ${value("fullname")}.`,
				`J’aimerais vous écrire au sujet de « ${value("service")} ».`,
				value("message"),
				value("phone") && `Vous pouvez me joindre au ${value("phone")}.`,
				value("email") && `Mon adresse e-mail est ${value("email")}.`,
			]
				.filter(Boolean)
				.join("\n\n"),
		);
	}

	return (
		<section
			aria-labelledby="titre-demande"
			className="requires-script rounded-3xl border border-gold-deep/30 bg-ivory p-5 shadow-soft sm:p-9 lg:p-10"
		>
			<h2
				ref={heading}
				tabIndex={-1}
				id="titre-demande"
				className="scroll-mt-8 text-3xl outline-none sm:text-4xl"
			>
				{preview ? "Vérifiez votre message" : "Votre demande"}
			</h2>
			<form onSubmit={prepare} hidden={!!preview} className="mt-6">
				<fieldset
					disabled={!ready}
					className="grid min-w-0 gap-x-5 gap-y-5 sm:grid-cols-2"
				>
					<legend className="sr-only">Coordonnées et soin souhaité</legend>
					<label className="field">
						Nom complet
						<input
							ref={nameInput}
							name="fullname"
							type="text"
							autoComplete="name"
							required
							pattern=".*\S.*"
							title="Saisissez votre nom"
							maxLength={80}
						/>
					</label>
					<label className="field">
						Sujet
						<select name="service" required defaultValue="">
							<option value="" disabled>
								Choisir un sujet
							</option>
							{services.map((service) => (
								<option key={service}>{service}</option>
							))}
						</select>
					</label>
					<label className="field">
						Téléphone (facultatif)
						<input name="phone" type="tel" autoComplete="tel" maxLength={30} />
					</label>
					<label className="field">
						E-mail (facultatif)
						<input
							name="email"
							type="email"
							autoComplete="email"
							maxLength={120}
						/>
					</label>
					<label className="field sm:col-span-2">
						Message (facultatif)
						<textarea
							name="message"
							rows={3}
							maxLength={600}
							placeholder="Vos disponibilités, vos questions…"
							className="resize-y"
						/>
					</label>
					<p className="text-sm sm:col-span-2">
						Vous pourrez relire votre demande, puis l’envoyer depuis WhatsApp ou
						votre messagerie.
					</p>
					<div className="sm:col-span-2">
						<Button
							type="submit"
							size="lg"
							className="w-full"
							icon={<ArrowRight size={17} />}
						>
							Préparer ma demande
						</Button>
					</div>
				</fieldset>
			</form>
			{preview && (
				<div className="mt-6">
					<p className="whitespace-pre-line wrap-anywhere rounded-2xl bg-cream p-5 text-base">
						{preview}
					</p>
					<p className="my-6 text-base">
						Choisissez votre application puis confirmez l’envoi dans celle-ci.
						L’équipe vous répondra pour convenir d’un créneau.
					</p>
					<div className="flex flex-wrap gap-4">
						<Button
							href={waLink(preview)}
							external
							icon={<WhatsAppIcon className="size-5" />}
						>
							Ouvrir WhatsApp
						</Button>
						<a
							className="text-link"
							href={`mailto:${site.email}?subject=${encodeURIComponent("Demande de rendez-vous et de renseignements")}&body=${encodeURIComponent(preview)}`}
						>
							Ouvrir ma messagerie <Mail size={17} aria-hidden="true" />
						</a>
					</div>
					<button
						type="button"
						className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-royal underline underline-offset-4"
						onClick={() => {
							editing.current = true;
							setPreview("");
						}}
					>
						<ArrowLeft aria-hidden="true" size={17} />
						Modifier ma demande
					</button>
				</div>
			)}
		</section>
	);
}
