import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { MotionProvider } from "@/components/ui/Button";
import { site } from "@/lib/site";
import "./globals.css";

const playfair = localFont({
	variable: "--font-playfair",
	display: "swap",
	adjustFontFallback: "Times New Roman",
	src: [
		{
			path: "../node_modules/@fontsource/playfair-display/files/playfair-display-latin-700-normal.woff2",
			weight: "700",
			style: "normal",
		},
		{
			path: "../node_modules/@fontsource/playfair-display/files/playfair-display-latin-500-italic.woff2",
			weight: "500",
			style: "italic",
		},
	],
});
const inter = localFont({
	variable: "--font-inter",
	display: "swap",
	weight: "100 900",
	src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
});

export const viewport: Viewport = { themeColor: "#fafaf8" };
export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: site.brand,
	applicationName: site.brand,
	authors: [{ name: site.brand }],
	robots: {
		index: true,
		follow: true,
		googleBot: { "max-image-preview": "large", "max-snippet": -1 },
	},
	icons: {
		icon: [
			{ url: "/favicon.ico", sizes: "48x48" },
			{ url: "/icon-192.png", sizes: "192x192", type: "image/png" },
		],
		apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
	},
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="fr-CM"
			data-scroll-behavior="smooth"
			className={`${playfair.variable} ${inter.variable} h-full antialiased`}
		>
			<body className="flex min-h-full flex-col">
				<a
					className="fixed left-4 top-3 z-50 -translate-y-[170%] rounded-xl bg-ivory px-5 py-3 font-semibold text-royal focus:translate-y-0"
					href="#contenu"
				>
					Aller au contenu
				</a>
				<MotionProvider>
					<Navbar />
					<main id="contenu" tabIndex={-1} className="grow outline-none">
						{children}
					</main>
					<Footer />
				</MotionProvider>
			</body>
		</html>
	);
}
