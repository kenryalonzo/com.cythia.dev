import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { LoaderProvider } from "@/components/LoaderProvider";
import "./globals.css";

const playfair = Playfair_Display({
	variable: "--font-playfair",
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "600", "700"],
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://cynthiacosmetique.com"),
	title: {
		default: "Cynthia Cosmétique — L'expertise au service de votre peau",
		template: "%s · Cynthia Cosmétique",
	},
	description:
		"Soins experts du visage, microneedling, beauté du regard et accompagnement personnalisé à Douala. Révélez la meilleure version de votre peau.",
	keywords: [
		"Cynthia Cosmétique",
		"soin visage Douala",
		"institut beauté Douala",
		"microneedling",
		"microblading",
		"extensions de cils",
		"beauté du regard",
		"soin peau Cameroun",
		"esthétique Douala",
		"cosmétique Douala",
	],
	authors: [{ name: "Cynthia Cosmétique" }],
	creator: "Cynthia Cosmétique",
	publisher: "Cynthia Cosmétique",
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		locale: "fr_FR",
		title: "Cynthia Cosmétique — L'expertise au service de votre peau",
		description:
			"Soins experts, microneedling, beauté du regard et accompagnement personnalisé à Douala.",
		siteName: "Cynthia Cosmétique",
		url: "https://cynthiacosmetique.com",
		images: [
			{
				url: "/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Cynthia Cosmétique — Institut de beauté haut de gamme à Douala",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Cynthia Cosmétique",
		description:
			"L'expertise au service de votre peau et de votre beauté naturelle.",
	},
	icons: {
		icon: [
			{
				url: "/favicon.ico",
				sizes: "48x48",
			},
			{
				url: "/icon-192.png",
				sizes: "192x192",
				type: "image/png",
			},
		],
		apple: [
			{
				url: "/apple-icon.png",
				sizes: "180x180",
				type: "image/png",
			},
		],
	},
	other: {
		"geo.region": "CM-LT",
		"geo.placename": "Douala",
		"geo.position": "4.0511;9.7679",
		ICBM: "4.0511, 9.7679",
	},
};

const globalJsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "BeautySalon",
			"@id": "https://cynthiacosmetique.com/#organisation",
			name: "Cynthia Cosmétique",
			description:
				"Soins experts du visage, microneedling, beauté du regard et accompagnement personnalisé à Douala. Révélez la meilleure version de votre peau.",
			url: "https://cynthiacosmetique.com",
			telephone: "+237696565756",
			email: "cynthiacosmetique237@gmail.com",
			founder: { "@type": "Person", name: "Cynthia" },
			foundingDate: "2022",
			areaServed: "Douala, Cameroun",
			address: {
				"@type": "PostalAddress",
				streetAddress: "Makepe Cour Suprême (Domino Market)",
				addressLocality: "Douala",
				addressRegion: "Littoral",
				addressCountry: "CM",
			},
			openingHoursSpecification: [
				{
					"@type": "OpeningHoursSpecification",
					dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
					opens: "08:00",
					closes: "19:00",
				},
			],
			image: "/assets/logo-cynthia.png",
			priceRange: "$$",
			sameAs: [
				"https://www.instagram.com/cynthiacosmetique",
				"https://www.facebook.com/p/Cynthia-cosmetique-100069296700084/",
				"https://www.tiktok.com/@cynthia.cosmtique5",
				"https://www.linkedin.com/in/cynthia-cosmetique-7385a2216/",
			],
		},
		{
			"@type": "BreadcrumbList",
			"@id": "https://cynthiacosmetique.com/#breadcrumb",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Accueil", item: "https://cynthiacosmetique.com" },
				{ "@type": "ListItem", position: 2, name: "Prestations", item: "https://cynthiacosmetique.com/prestation" },
				{ "@type": "ListItem", position: 3, name: "À propos", item: "https://cynthiacosmetique.com/a-propos" },
				{ "@type": "ListItem", position: 4, name: "Contact", item: "https://cynthiacosmetique.com/contact" },
			],
		},
	],
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="fr"
			data-scroll-behavior="smooth"
			className={`${playfair.variable} ${inter.variable} h-full antialiased`}
		>
			<head>
				<link rel="icon" href="/favicon.ico" sizes="48x48" />
				<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
				<link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180" />
				<link rel="preload" as="image" href="/assets/images/left-image-effect.webp" fetchPriority="high" />
				<link rel="preload" as="image" href="/assets/images/hero-right-image.webp" fetchPriority="high" media="(min-width: 768px)" />
				<link rel="preload" as="image" href="/assets/images/hero-right-image-mobile.webp" fetchPriority="high" media="(max-width: 767px)" />
			</head>
			<body className="min-h-full flex flex-col bg-ivory">
				<LoaderProvider>{children}</LoaderProvider>
				<Script id="scroll-restore" strategy="afterInteractive">
					{`if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; } window.scrollTo(0, 0);`}
				</Script>
				<script
					type="application/ld+json"
					/* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD */
					dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
				/>
			</body>
		</html>
	);
}
