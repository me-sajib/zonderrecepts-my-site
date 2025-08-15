"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import HeroBanner from "../components/hero-banner";
import FeaturedProducts from "@/components/featured-products";
import TrustSection from "@/components/trust-section";
import HowItWorks from "@/components/how-it-works";
import Testimonials from "@/components/testimonials";
import OrderTracking from "@/components/order-tracking";
import { Mail, Package, Truck, Check, X } from "lucide-react";

export default function Home() {
	const [showFinalModal, setShowFinalModal] = useState(false);
	const [orderId, setOrderId] = useState("");
	const searchParams = useSearchParams();

	useEffect(() => {
		// Check if user is coming from checkout with order confirmation
		const orderConfirmed = searchParams.get("orderConfirmed");
		const orderIdParam = searchParams.get("orderId");

		if (orderConfirmed === "true" && orderIdParam) {
			setOrderId(orderIdParam);
			setShowFinalModal(true);
		}
	}, [searchParams]);

	const closeModal = () => {
		setShowFinalModal(false);
	};

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Hero Section */}
			<HeroBanner />

			{/* Featured Products */}
			<section className="py-16 bg-white">
				<FeaturedProducts />
			</section>

			{/* Trust Section */}
			<section className="py-16 bg-gray-50">
				<TrustSection />
			</section>

			{/* How It Works */}
			<section className="py-16 bg-gray-50">
				<HowItWorks />
			</section>

			{/* Order Tracking Section */}
			<section className="py-16 bg-white">
				<OrderTracking />
			</section>

			{/* Enhanced Testimonials */}
			<section className="py-16 bg-gray-50">
				<Testimonials />
			</section>

			{/* Final Order Confirmation Modal */}
			{showFinalModal && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
					<div className="relative w-full max-w-md">
						{/* Main Modal Content */}
						<div className="relative bg-white rounded-2xl shadow-2xl p-8 overflow-hidden">
							{/* Close Button */}
							<button
								onClick={closeModal}
								className="absolute top-4 right-4 z-20 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200"
							>
								<X className="w-5 h-5 text-gray-600" />
							</button>

							<div className="relative z-10 text-center">
								{/* Success Icon */}
								<div className="relative mb-6">
									<div className="w-20 h-20 mx-auto relative">
										<div className="absolute inset-0 border-4 border-green-200 rounded-full animate-pulse"></div>
										<div className="absolute inset-2 bg-green-500 rounded-full flex items-center justify-center">
											<Check className="w-10 h-10 text-white" />
										</div>
									</div>
								</div>

								{/* Success Message */}
								<h3 className="text-2xl font-bold text-gray-900 mb-4">
									Bestelling Succesvol!
								</h3>

								{/* Order Number */}
								<div className="bg-green-50 rounded-xl p-4 mb-6 border border-green-200">
									<div className="flex items-center justify-center mb-2">
										<Package className="w-6 h-6 text-green-600 mr-2" />
										<span className="font-bold text-green-600">
											Bestelling #{orderId}
										</span>
									</div>
									<p className="text-gray-600 text-sm">
										U ontvangt binnenkort een bevestigingsmail.
									</p>
								</div>

								{/* Next Steps */}
								<div className="space-y-4 mb-6">
									<div className="flex items-center justify-center">
										<Mail className="w-5 h-5 text-blue-600 mr-3" />
										<span className="text-gray-700">
											Controleer uw email voor betaling
										</span>
									</div>
									<div className="flex items-center justify-center">
										<Truck className="w-5 h-5 text-green-600 mr-3" />
										<span className="text-gray-700">
											Verzending binnen 24-48 uur
										</span>
									</div>
								</div>

								{/* Close Message */}
								<div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
									<p className="text-gray-600 text-sm">
										Klik op het X-icoon om dit venster te sluiten
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
