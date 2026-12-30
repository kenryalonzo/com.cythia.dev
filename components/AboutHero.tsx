import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function AboutHero() {
	return (
		<section className="hero-paper relative overflow-hidden">
			<div className="container-luxe grid items-center pt-27 md:grid-cols-[1.12fr_0.88fr] md:pt-32 lg:pt-36">
				<div className="relative z-10 md:pt-7 md:pb-20">
					<p className="eyebrow">L’institut à Douala</p>
					<h1 className="page-title mt-5">
						Derrière le soin, <br className="hidden lg:block" />
						<em>Cynthia.</em>
					</h1>
					<figure className="hero-intro mt-6 max-w-md">
						<blockquote className="text-pretty font-display italic font-medium text-2xl leading-snug text-royal lg:text-[1.8rem]">
							« J’ai créé cet espace pour que chaque femme puisse se regarder
							avec fierté. »
						</blockquote>
						<figcaption className="mt-4 text-balance text-sm">
							Cynthia, fondatrice et experte du regard et de la peau
						</figcaption>
					</figure>
					<Button
						href="#histoire"
						icon={<ArrowDown size={17} />}
						className="mt-7"
						size="lg"
					>
						Notre histoire
					</Button>
				</div>
				<div className="relative isolate mx-auto mt-8 aspect-[4/4.6] w-full max-w-[22rem] self-end md:mt-0 md:max-w-[32rem]">
					<div className="absolute inset-0 -z-10 rounded-t-full border border-b-0 border-gold-deep/65 p-3">
						<div className="size-full rounded-t-full bg-cream-deep" />
					</div>
					<Image
						src="/assets/images/cynthia-vision-noBg.webp"
						alt="Cynthia, fondatrice de Cynthia Cosmétique"
						priority
						quality={85}
						fill
						sizes="(min-width:1280px) 500px,(min-width:768px) 42vw,90vw"
						className="object-cover object-[center_12%]"
					/>
				</div>
			</div>
		</section>
	);
}
