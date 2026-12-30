import { ArrowLeft } from "lucide-react";
import { Lotus } from "@/components/ui/Brand";
import { Button } from "@/components/ui/Button";

export const metadata = {
	title: "Page introuvable · Cynthia Cosmétique",
	robots: { index: false },
};

export default function NotFound() {
	return (
		<div className="hero-paper flex min-h-[80svh] flex-col items-center justify-center gap-7 px-6 pb-20 pt-36 text-center">
			<Lotus className="w-16 text-gold-deep" />
			<span className="text-sm tracking-widest text-bronze">404</span>
			<h1 className="page-title">Page introuvable</h1>
			<p>Cette page a été déplacée ou n’existe plus.</p>
			<Button href="/">
				<ArrowLeft aria-hidden="true" size={18} />
				Retour à l’accueil
			</Button>
		</div>
	);
}
