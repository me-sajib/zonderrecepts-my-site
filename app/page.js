import HeroBanner from "../components/hero-banner";
import FeaturedProducts from "@/components/featured-products";

export default function Home() {
	return (
		<div className="min-h-screen">
			<HeroBanner />
			<FeaturedProducts />
		</div>
	);
}
