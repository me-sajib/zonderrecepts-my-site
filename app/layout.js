import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PharmacyHeader from "@/components/pharmacy-header";
import PharmacyFooter from "@/components/pharmacy-footer";
import { CartProvider } from "@/context/cart-context";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "ZonderRecepts - Uw Online Apotheek",
	icons: {
		icon: "/favicon.ico",
	},
	description:
		"ZonderRecepts is your trusted online pharmacy for prescription-free medications, vitamins, and personal care products. Enjoy fast delivery and expert advice.",
	openGraph: {
		title: "ZonderRecepts - Uw Online Apotheek",
		description:
			"ZonderRecepts is your trusted online pharmacy for prescription-free medications, vitamins, and personal care products. Enjoy fast delivery and expert advice.",
		url: "https://zonderrecepts.com",
		siteName: "ZonderRecepts",
		type: "website",
		images: [
			{
				url: "https://zonderrecepts.com/images/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "ZonderRecepts - Uw Online Apotheek",
			},
		],
		locale: "nl-NL",
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<AuthProvider>
					<CartProvider>
						<PharmacyHeader />
						<Toaster richColors position="top-right" />
						{children}
						<PharmacyFooter />
					</CartProvider>
				</AuthProvider>
			</body>
		</html>
	);
}
