import { Package, Truck, CheckCircle, Clock, MapPin, Search } from "lucide-react";
import Link from "next/link";

export default function OrderTracking() {
	const trackingSteps = [
		{
			icon: Package,
			title: "Bestelling Ontvangen",
			description: "Uw bestelling is succesvol ontvangen en wordt verwerkt",
			status: "completed",
			time: "Binnen 1 uur"
		},
		{
			icon: CheckCircle,
			title: "Betaling Bevestigd",
			description: "Betaling is succesvol verwerkt en goedgekeurd",
			status: "completed",
			time: "Binnen 2 uur"
		},
		{
			icon: Truck,
			title: "Verzending",
			description: "Uw pakket wordt voorbereid en verzonden via PostNL",
			status: "active",
			time: "24-48 uur"
		},
		{
			icon: MapPin,
			title: "Levering",
			description: "Uw pakket wordt discreet bij u afgeleverd door PostNL",
			status: "pending",
			time: "1-2 werkdagen"
		}
	];

	const getStatusColor = (status) => {
		switch (status) {
			case "completed":
				return "text-green-600 bg-green-50 border-green-200";
			case "active":
				return "text-blue-600 bg-blue-50 border-blue-200";
			case "pending":
				return "text-gray-400 bg-gray-50 border-gray-200";
			default:
				return "text-gray-400 bg-gray-50 border-gray-200";
		}
	};

	const getIconColor = (status) => {
		switch (status) {
			case "completed":
				return "text-green-600";
			case "active":
				return "text-blue-600";
			case "pending":
				return "text-gray-400";
			default:
				return "text-gray-400";
		}
	};

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-16">
				<div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
					<Package className="w-4 h-4 mr-2" />
					Order Tracking
				</div>
				<h2 className="text-4xl font-bold text-gray-900 mb-4">
					Volg Uw Bestelling
				</h2>
				<p className="text-xl text-gray-600 max-w-3xl mx-auto">
					Na betaling kunt u de status van uw bestelling real-time volgen.
					Wij zorgen voor een transparante en betrouwbare levering.
				</p>
			</div>

			<div className="grid lg:grid-cols-2 gap-12 items-center">
				{/* Tracking Steps */}
				<div className="space-y-8">
					{trackingSteps.map((step, index) => {
						const IconComponent = step.icon;
						return (
							<div key={index} className="flex items-start space-x-4">
								<div className={`flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center ${getStatusColor(step.status)}`}>
									<IconComponent className={`w-6 h-6 ${getIconColor(step.status)}`} />
								</div>
								<div className="flex-1 min-w-0">
									<div className="flex items-center justify-between mb-2">
										<h3 className="text-lg font-semibold text-gray-900">
											{step.title}
										</h3>
										<span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
											{step.time}
										</span>
									</div>
									<p className="text-gray-600">
										{step.description}
									</p>
								</div>
							</div>
						);
					})}
				</div>

				{/* Tracking Info Card */}
				<div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
					<div className="space-y-6">
						<div className="text-center">
							<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
								<Truck className="w-8 h-8 text-gray-700" />
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-2">
								PostNL Tracking Systeem
							</h3>
							<p className="text-gray-600">
								Al onze pakketten worden verzonden via PostNL met real-time tracking
							</p>
						</div>

						<div className="space-y-4">
							<div className="flex items-center space-x-3">
								<CheckCircle className="w-5 h-5 text-green-600" />
								<span className="text-gray-700">100% Discreet verpakt</span>
							</div>
							<div className="flex items-center space-x-3">
								<Search className="w-5 h-5 text-blue-600" />
								<span className="text-gray-700">PostNL Track & Trace beschikbaar</span>
							</div>
							<div className="flex items-center space-x-3">
								<CheckCircle className="w-5 h-5 text-green-600" />
								<span className="text-gray-700">24/7 Klantenservice</span>
							</div>
							<div className="flex items-center space-x-3">
								<CheckCircle className="w-5 h-5 text-green-600" />
								<span className="text-gray-700">Gratis verzending vanaf €200</span>
							</div>
						</div>

						{/* PostNL Benefits */}
						<div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
							<h4 className="font-semibold mb-2 text-gray-900">PostNL Voordelen:</h4>
							<ul className="text-sm text-gray-600 space-y-1">
								<li>• Real-time tracking updates</li>
								<li>• Betrouwbare levering in heel Nederland & België</li>
								<li>• Flexibele bezorgopties</li>
								<li>• Professionele service</li>
							</ul>
						</div>
					</div>
				</div>
			</div>

			{/* PostNL Tracking Information */}
			<div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
				<div className="text-center mb-8">
					<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
						<Search className="w-8 h-8 text-gray-700" />
					</div>
					<h3 className="text-2xl font-bold text-gray-900 mb-2">
						PostNL Track & Trace
					</h3>
					<p className="text-gray-600 max-w-2xl mx-auto">
						Na verzending ontvangt u een PostNL trackingnummer waarmee u uw pakket kunt volgen.
						U krijgt real-time updates over de status en verwachte bezorgdatum.
					</p>
				</div>

				<div className="grid md:grid-cols-3 gap-6">
					<div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200">
						<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 border border-gray-200">
							<Package className="w-6 h-6 text-gray-700" />
						</div>
						<h4 className="font-semibold text-gray-900 mb-2">Tracking Nummer</h4>
						<p className="text-sm text-gray-600">Ontvangt u per email na verzending</p>
					</div>
					<div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200">
						<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 border border-gray-200">
							<Clock className="w-6 h-6 text-gray-700" />
						</div>
						<h4 className="font-semibold text-gray-900 mb-2">Real-time Updates</h4>
						<p className="text-sm text-gray-600">Volg elke stap van uw pakket</p>
					</div>
					<div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200">
						<div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 border border-gray-200">
							<MapPin className="w-6 h-6 text-gray-700" />
						</div>
						<h4 className="font-semibold text-gray-900 mb-2">Bezorgopties</h4>
						<p className="text-sm text-gray-600">Thuisbezorging of PostNL punt</p>
					</div>
				</div>
			</div>

			{/* CTA Section */}
			<div className="mt-16 text-center">
				<div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
					<h3 className="text-2xl font-bold text-gray-900 mb-4">
						Klaar om te bestellen?
					</h3>
					<p className="text-gray-600 mb-6 max-w-2xl mx-auto">
						Bekijk ons uitgebreide assortiment en profiteer van onze snelle levering en discrete service via PostNL.
					</p>
					<Link
						href="/medicijnen"
						className="btn btn-primary px-8 py-4 text-lg shadow-sm hover:shadow-md transition-all duration-300"
					>
						Bekijk Producten
					</Link>
				</div>
			</div>
		</div>
	);
}
