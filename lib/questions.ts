import { openingHours, site } from "@/lib/site";
import { brows, lashes, micro, price, signature } from "@/lib/treatments";

const booking = {
	question: "Comment prendre rendez-vous ?",
	answer: `Écrivez-nous sur WhatsApp ou appelez le ${site.phone}. Indiquez le soin qui vous intéresse et vos disponibilités. Votre rendez-vous est confirmé lorsque l’équipe vous répond avec un créneau.`,
};

const rates = {
	question: "Combien coûte un soin chez Cynthia Cosmétique à Douala ?",
	answer: `Le soin Signature est proposé dès ${price(signature.from)}, les extensions de cils dès ${price(lashes.from)}, le microblading dès ${price(brows.from)} et le microneedling dès ${price(micro.from)}. L’équipe vous précise le tarif du soin choisi avant la séance.`,
};

export const questions = [
	rates,
	{
		question: "Comment choisir mon premier soin ?",
		answer:
			"Parlez-nous de votre routine et de ce que vous aimeriez changer. À l’institut, nous observons votre peau avec vous avant de vous proposer un soin et de vous en préciser le tarif.",
	},
	{
		question: "Combien de temps prévoir à l’institut ?",
		answer:
			"Prévoyez en général 45 minutes à une heure pour un soin du visage. La durée dépend de la prestation choisie. L’équipe vous la précise lors de la réservation.",
	},
	{
		question: "Quels moyens de paiement acceptez-vous ?",
		answer:
			"Vous pouvez régler en espèces, par Orange Money, MTN Mobile Money ou par carte bancaire.",
	},
	{
		question: "Où se trouve Cynthia Cosmétique ?",
		answer: `L’institut se trouve à ${site.address}, à ${site.city}, au Cameroun. ${openingHours}. L’institut est fermé le dimanche.`,
	},
	booking,
];

export const treatmentQuestions = [
	{
		question: "Comment connaître le prix exact d’une prestation ?",
		answer:
			"La carte indique les tarifs de départ en FCFA. Sélectionnez le soin qui vous intéresse pour demander à l’équipe de préciser son prix sur WhatsApp.",
	},
	{
		question: "Puis-je venir si j’ai la peau sensible ?",
		answer:
			"Précisez vos sensibilités avant la séance. L’équipe vous expliquera les produits et les gestes envisagés pour que vous puissiez choisir ensemble un soin adapté.",
	},
	{
		question: "Que ressent-on pendant le microneedling ?",
		answer:
			"Les sensations varient selon les personnes et les zones du visage. Certaines clientes décrivent de légers picotements. Signalez tout inconfort à la personne qui réalise le soin.",
	},
	{
		question: "Combien de séances faut-il prévoir ?",
		answer:
			"Le nombre de séances et leur espacement dépendent du soin, de votre peau et de vos attentes. L’équipe en discute avec vous lors du premier rendez-vous.",
	},
	{
		question: "Combien de temps durent les résultats ?",
		answer:
			"La durée varie selon la prestation et votre routine. À la fin du soin, nous vous expliquons les gestes d’entretien et le suivi adapté.",
	},
	{
		question: "Comment s’inscrire à une formation à Douala ?",
		answer:
			"Choisissez la formation en microblading, en extensions de cils ou le programme complet. Depuis la rubrique Formations, demandez les prochaines dates, les tarifs et les modalités d’inscription à l’institut.",
	},
];
