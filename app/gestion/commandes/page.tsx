import { OrderDesk } from "@/components/boutique/OrderDesk";

export const metadata = {
	title: "Suivi des commandes · Cynthia Cosmétique",
	robots: { index: false, follow: false },
	referrer: "no-referrer",
};

export default function OrdersPage() {
	return (
		<section className="hero-paper px-5 pt-32 pb-16 md:pt-40">
			<div className="mx-auto max-w-3xl">
				<p className="eyebrow">Espace de l’institut</p>
				<h1 className="section-title mt-4">
					Suivi des <em>commandes</em>
				</h1>
				<OrderDesk />
			</div>
		</section>
	);
}
