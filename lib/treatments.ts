export interface Treatment {
	name: string;
	description: string;
	from?: number;
	anchor?: string;
	portrait?: string;
}

export interface Collection {
	id: string;
	title: string;
	shortTitle: string;
	intro: string;
	image: string;
	alt: string;
	items: Treatment[];
}

export const signature = {
	anchor: "soin-signature",
	name: "Soin Signature",
	description:
		"Un nettoyage suivi d’un soin hydratant pour retrouver douceur et éclat.",
	from: 5000,
};
export const micro = {
	name: "Microneedling",
	description:
		"Un protocole personnalisé pour travailler le grain de peau et l’apparence des marques.",
	from: 35000,
};
export const brows = {
	anchor: "microblading",
	portrait: "/assets/images/brow_lift.avif",
	name: "Microblading",
	description:
		"Un dessin poil à poil, adapté à la ligne naturelle de vos sourcils.",
	from: 15000,
};
export const lashes = {
	anchor: "extensions-de-cils",
	portrait: "/assets/images/extension_des_cils.avif",
	name: "Extensions de cils",
	description:
		"Une pose sur mesure, du résultat le plus discret au plus intense.",
	from: 7000,
};

export const collections: Collection[] = [
	{
		id: "soins-visage",
		title: "Soins du visage",
		shortTitle: "Visage",
		intro:
			"Un teint terne, des tiraillements ou des imperfections ? Nous choisissons ensemble la texture et les gestes qui conviennent à votre peau.",
		image: "/assets/images/cleanup.webp",
		alt: "Massage du visage avec une mousse nettoyante",
		items: [
			signature,
			{
				anchor: "clean-face-detox",
				name: "Clean Face Detox",
				description:
					"Un nettoyage en profondeur pour les peaux sujettes aux imperfections.",
				from: 5000,
			},
			{
				anchor: "glow-therapy",
				name: "Glow Therapy",
				description: "Un soin éclat pour réveiller les teints ternes.",
				from: 7000,
			},
			{
				anchor: "skin-drink",
				name: "Skin Drink",
				description: "Un soin hydratant pour les peaux en manque de confort.",
				from: 10000,
			},
			{
				anchor: "soin-renaissance",
				name: "Soin Renaissance",
				description: "Un rituel axé sur la souplesse et la fermeté.",
				from: 15000,
			},
		],
	},
	{
		id: "microneedling",
		title: "Microneedling",
		shortTitle: "Microneedling",
		intro:
			"Avant la séance, nous prenons le temps de parler de votre peau, de vos attentes et des précautions à connaître. L’équipe vous explique chaque étape avant de commencer.",
		image: "/assets/images/microneeding.jpg",
		alt: "Application d’un soin sur la joue en cabine",
		items: [micro],
	},
	{
		id: "beaute-regard",
		title: "Beauté du regard",
		shortTitle: "Regard",
		intro:
			"Une ligne de sourcils mieux définie, des cils plus courbés ou un regard plus intense. Nous partons de votre expression naturelle.",
		image: "/assets/images/brow_lift.avif",
		alt: "Portrait de face montrant la ligne des sourcils",
		items: [
			brows,
			{
				anchor: "microshading",
				name: "Microshading",
				portrait: "/assets/images/microshading.webp",
				description:
					"Un dégradé poudré pour donner de la densité aux sourcils.",
			},
			{
				anchor: "brow-lift",
				name: "Brow Lift",
				portrait: "/assets/images/beaute-au-regard.jpg",
				description: "Une mise en forme qui discipline et relève les sourcils.",
			},
			lashes,
			{
				anchor: "rehaussement-de-cils",
				name: "Rehaussement de cils",
				portrait: "/assets/images/rehaussemnet.webp",
				description: "Une courbure plus marquée, sans ajouter de cils.",
			},
		],
	},
	{
		id: "massages",
		title: "Massages et bien-être",
		shortTitle: "Massages",
		intro:
			"Dites-nous où vous ressentez des tensions. Nous adaptons la pression et le rythme du massage à vos préférences.",
		image: "/assets/images/massage.webp",
		alt: "Moment de détente sur une table de massage",
		items: [
			{
				name: "Massage relaxant",
				description:
					"Une parenthèse de douceur pour relâcher les tensions du corps.",
				from: 10000,
			},
		],
	},
	{
		id: "epilation",
		title: "Épilation",
		shortTitle: "Épilation",
		intro:
			"Précisez la zone souhaitée lors de votre demande pour connaître le tarif et la durée de votre rendez-vous.",
		image: "/assets/images/epilation_impecable.webp",
		alt: "Jambes sur un drapé de soie ivoire",
		items: [
			{
				name: "Épilation",
				description: "À la cire ou définitive, selon la zone et vos besoins.",
				from: 3000,
			},
		],
	},
	{
		id: "formations",
		title: "Formations professionnelles",
		shortTitle: "Formations",
		intro:
			"À Douala, Cynthia transmet ses gestes aux professionnelles de la beauté. Contactez l’institut pour recevoir les dates, le contenu et les tarifs des prochaines sessions.",
		image: "/assets/images/formation_pro.webp",
		alt: "Toque et diplôme sur un tissu crème",
		items: [
			{
				anchor: "formation-microblading",
				name: "Microblading Expert",
				description: "Le tracé et la création d’une ligne de sourcils.",
			},
			{
				anchor: "formation-extensions-de-cils",
				name: "Extensions de cils",
				description: "Les gestes de la pose et le choix du volume.",
			},
			{
				anchor: "formation-complete",
				name: "Programme complet",
				description: "Le parcours de formation proposé par l’institut.",
			},
		],
	},
];

export const featured = [
	{
		...signature,
		id: signature.anchor,
		image: "/assets/images/soin-expert.jpg",
	},
	{ ...micro, id: "microneedling", image: "/assets/images/microneeding.jpg" },
	{ ...brows, id: brows.anchor, image: "/assets/images/microshading.webp" },
	{
		...lashes,
		id: lashes.anchor,
		image: lashes.portrait,
	},
];

export function price(amount: number) {
	return `${amount.toLocaleString("fr-FR")} FCFA`;
}
