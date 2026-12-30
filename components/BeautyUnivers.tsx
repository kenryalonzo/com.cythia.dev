import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/lib/site";
import {
	type Collection,
	collections,
	price,
	type Treatment,
} from "@/lib/treatments";
import { cn } from "@/lib/utils";

function Heading({
	collection,
	index,
}: {
	collection: Collection;
	index: number;
}) {
	return (
		<>
			<p className="eyebrow">
				0{index + 1} /{" "}
				{collection.id === "formations" ? "Transmission" : "Cynthia Cosmétique"}
			</p>
			<h2 className="mt-4 text-balance text-[clamp(1.75rem,4vw,3.6rem)] leading-[1.12] wrap-anywhere">
				{collection.title}
			</h2>
			<p className="mt-5 max-w-lg text-pretty">{collection.intro}</p>
		</>
	);
}

function TreatmentList({ collection }: { collection: Collection }) {
	const training = collection.id === "formations";
	return (
		<ul className="mt-8 divide-y divide-royal/15 border-y border-royal/15">
			{collection.items.map(({ name, description, from, anchor }) => (
				<li
					key={name}
					id={anchor}
					className="scroll-mt-8 target:bg-gold-soft/55"
				>
					<a
						href={waLink(
							training
								? `Bonjour Cynthia, je souhaite recevoir le programme et les dates de la formation « ${name} ».`
								: `Bonjour Cynthia, je souhaite réserver la prestation « ${name} ». Quels sont vos prochains créneaux ?`,
						)}
						className="group flex items-center justify-between gap-3 py-5"
					>
						<div className="flex-1">
							<div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
								<h3 className="text-xl font-semibold sm:text-2xl">{name}</h3>
								<span className="text-sm font-medium text-royal">
									{from ? `Dès ${price(from)}` : "Sur demande"}
								</span>
							</div>
							<p className="mt-1 max-w-md text-[0.94rem]">{description}</p>
						</div>
						<span className="ml-1 grid size-9 shrink-0 place-items-center rounded-full text-royal transition-colors duration-500 group-hover:bg-gold group-focus-visible:bg-gold">
							<ArrowUpRight aria-hidden="true" size={19} />
						</span>
						<span className="sr-only">
							Écrire sur WhatsApp pour{" "}
							{training ? "cette formation" : "ce soin"}
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

function Booking({ item }: { item: Treatment }) {
	return (
		<div className="mt-6">
			<p className="mb-6 text-lg font-medium text-royal">
				{item.from ? `À partir de ${price(item.from)}` : "Tarif sur demande"}
			</p>
			<Button
				href={waLink(
					`Bonjour Cynthia, je souhaite prendre rendez-vous pour la prestation « ${item.name} ».`,
				)}
				external
				icon={<WhatsAppIcon className="size-5" />}
			>
				Réserver sur WhatsApp
			</Button>
		</div>
	);
}

function Editorial({
	collection,
	index,
}: {
	collection: Collection;
	index: number;
}) {
	const { id, image, alt, items } = collection;
	const training = id === "formations";
	return (
		<section
			id={id}
			className={cn(
				"section-space",
				id === "microneedling" ? "bg-cream" : "bg-ivory",
			)}
		>
			<div className="container-luxe grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[8%]">
				<Reveal
					className={cn(
						"relative overflow-hidden bg-cream-deep",
						id === "soins-visage"
							? "aspect-[4/3] rounded-3xl lg:aspect-[4/5] lg:rounded-t-full"
							: "aspect-[4/3] rounded-3xl",
						id === "microneedling" && "lg:order-last",
					)}
				>
					<Image
						fill
						src={image}
						alt={alt}
						quality={85}
						sizes="(min-width:1280px) 605px, (min-width:1024px) 46vw, 94vw"
						className="object-cover object-[center_37%]"
					/>
				</Reveal>
				<Reveal delay={0.08}>
					<Heading collection={collection} index={index} />
					{items.length === 1 ? (
						<>
							<p className="mt-3 max-w-lg">{items[0].description}</p>
							<Booking item={items[0]} />
						</>
					) : (
						<>
							{!training && (
								<p className="mt-4 text-sm font-medium text-royal">
									Sélectionnez un soin pour le réserver sur WhatsApp.
								</p>
							)}
							<TreatmentList collection={collection} />
							{training && (
								<a
									href={waLink(
										"Bonjour Cynthia, je souhaite recevoir le programme de vos formations.",
									)}
									className="text-link mt-5"
								>
									Demander le programme{" "}
									<ArrowUpRight aria-hidden="true" size={17} />
								</a>
							)}
						</>
					)}
				</Reveal>
			</div>
		</section>
	);
}

function Eyes({
	collection,
	index,
}: {
	collection: Collection;
	index: number;
}) {
	return (
		<section id={collection.id} className="section-space bg-ivory">
			<div className="container-luxe">
				<Reveal>
					<Heading collection={collection} index={index} />
				</Reveal>
				<Reveal className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
					{collection.items.map(
						({ name, from, description, portrait, anchor }, i) => (
							<a
								key={name}
								id={anchor}
								href={waLink(
									`Bonjour Cynthia, je suis intéressé(e) par la prestation « ${name} ».`,
								)}
								className="group flex scroll-mt-10 items-center gap-5 sm:block target:underline target:underline-offset-4 target:decoration-gold-deep"
							>
								<div
									className={cn(
										"relative aspect-[4/5] w-1/3 shrink-0 overflow-hidden rounded-2xl bg-cream sm:mb-6 sm:aspect-[5/4] sm:w-full lg:aspect-[4/5]",
										i % 2 === 0 && "lg:rounded-t-full",
									)}
								>
									<Image
										src={portrait ?? collection.image}
										fill
										sizes="(min-width:1024px) 19vw,(min-width:640px) 44vw,30vw"
										className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
										alt=""
									/>
								</div>
								<div>
									<h3 className="text-xl font-semibold">{name}</h3>
									<p className="mt-2 text-[0.94rem]">{description}</p>
									<p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-royal">
										{from ? `Dès ${price(from)}` : "Sur demande"}
										<ArrowUpRight aria-hidden="true" size={16} />
										<span className="sr-only"> sur WhatsApp</span>
									</p>
								</div>
							</a>
						),
					)}
				</Reveal>
			</div>
		</section>
	);
}

export function BeautyUnivers() {
	const [face, micro, eyes, massage, wax, training] = collections;
	return (
		<>
			<Editorial collection={face} index={0} />
			<Editorial collection={micro} index={1} />
			<Eyes collection={eyes} index={2} />
			<div className="section-space bg-cream">
				<div className="container-luxe grid gap-16 md:grid-cols-2 md:gap-[7%]">
					{[massage, wax].map((collection, i) => (
						<section
							key={collection.id}
							id={collection.id}
							className="flex flex-col"
						>
							<Reveal className="relative mb-7 aspect-[3/2] overflow-hidden rounded-3xl bg-cream-deep">
								<Image
									fill
									src={collection.image}
									alt={collection.alt}
									sizes="(min-width:1280px) 560px, (min-width:768px) 44vw, 94vw"
									className="object-cover"
								/>
							</Reveal>
							<Heading collection={collection} index={i + 3} />
							<p className="mt-2 grow">{collection.items[0].description}</p>
							<Booking item={collection.items[0]} />
						</section>
					))}
				</div>
			</div>
			<Editorial collection={training} index={5} />
		</>
	);
}
