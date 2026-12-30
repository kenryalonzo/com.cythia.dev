const phone = "+237 696 56 57 56";

export const site = {
	brand: "Cynthia Cosmétique",
	url: "https://www.cynthiacosmetique.com",
	phone,
	phoneRaw: phone.replaceAll(" ", ""),
	email: "cynthiacosmetique237@gmail.com",
	address: "Makepe Cour Suprême (Domino Market)",
	city: "Douala",
	instagram: "https://www.instagram.com/cynthiacosmetique",
	facebook: "https://www.facebook.com/p/Cynthia-cosmetique-100069296700084/",
	tiktok: "https://www.tiktok.com/@cynthia.cosmtique5",
	linkedin: "https://www.linkedin.com/in/cynthia-cosmetique-7385a2216/",
	opens: "09:00",
	closes: "19:00",
} as const;

function formatHour(time: string) {
	const [hours, minutes] = time.split(":");
	return `${Number(hours)} h${minutes === "00" ? "" : ` ${minutes}`}`;
}
export const openingHours = `Du lundi au samedi, de ${formatHour(site.opens)} à ${formatHour(site.closes)}`;
export const locationQuery = encodeURIComponent(
	`${site.brand}, ${site.address}, ${site.city}, Cameroun`,
);
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${locationQuery}`;

export function pathForProduct<S extends string>(slug: S) {
	return `/produits/${slug}` as const;
}
export const productPath = pathForProduct("lentilles");

export const navLinks = [
	{ label: "Accueil", href: "/" },
	{ label: "Nos soins", href: "/prestation" },
	{ label: "Boutique", href: productPath },
	{ label: "L’institut", href: "/a-propos" },
	{ label: "Contact", href: "/contact" },
] as const;

export function waLink(
	message = "Bonjour Cynthia, je souhaite prendre rendez-vous à l’institut.",
) {
	return `https://wa.me/${site.phoneRaw.slice(1)}?text=${encodeURIComponent(message)}`;
}
