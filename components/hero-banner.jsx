import { ArrowRight, Star, Truck, Shield, Clock, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HeroBanner() {
	return (
		<section className="bg-white py-24 overflow-hidden">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid lg:grid-cols-2 gap-16 items-center">
					{/* Content */}
					<div className="space-y-8">
						<h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
							Bestel <span className="text-gray-900">Medicijnen</span> <br />
							<span className="text-gray-900">Zonder Recept</span>
						</h1>

						<p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
							Betrouwbare online apotheek met discrete levering. Wij bieden een breed assortiment van hoogwaardige medicijnen,
							zorgvuldig geselecteerd en met uitgebreide informatie per product.
						</p>

						{/* Trust Features */}
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8">
							<div className="flex items-center space-x-3 bg-gray-50 rounded-xl p-4 border border-gray-200">
								<div className="p-2 bg-green-50 rounded-lg">
									<CheckCircle className="w-5 h-5 text-green-600" />
								</div>
								<span className="text-sm font-medium text-gray-700">100% Veilig</span>
							</div>
							<div className="flex items-center space-x-3 bg-gray-50 rounded-xl p-4 border border-gray-200">
								<div className="p-2 bg-blue-50 rounded-lg">
									<Truck className="w-5 h-5 text-blue-600" />
								</div>
								<span className="text-sm font-medium text-gray-700">Snelle Levering</span>
							</div>
							<div className="flex items-center space-x-3 bg-gray-50 rounded-xl p-4 border border-gray-200">
								<div className="p-2 bg-purple-50 rounded-lg">
									<Shield className="w-5 h-5 text-purple-600" />
								</div>
								<span className="text-sm font-medium text-gray-700">Gecertificeerd</span>
							</div>
						</div>

						{/* CTA Buttons */}
						<div className="flex flex-col sm:flex-row gap-4 pt-4">
							<Link
								href={"/medicijnen"}
								className="btn btn-primary px-8 py-4 text-lg shadow-sm hover:shadow-md transition-all duration-300"
							>
								Shop Nu
								<ArrowRight className="ml-2 w-5 h-5" />
							</Link>
							<Link
								href={"/veelgestelde-vragen"}
								className="btn btn-secondary px-8 py-4 text-lg"
							>
								Meer Informatie
							</Link>
						</div>
					</div>

					{/* Visual Element */}
					<div className="relative">
						<div className="relative z-10">
							<div className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-200">
								<div className="text-gray-900 text-center space-y-4">
									<div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto border border-gray-200">
										<Shield className="w-8 h-8 text-gray-700" />
									</div>
									<h3 className="text-xl font-semibold">Betrouwbare Online Apotheek</h3>
									<p className="text-gray-600">
										Al meer dan 10.000 tevreden klanten vertrouwen op onze service
									</p>
									<div className="flex items-center justify-center space-x-2 pt-2">
										<div className="flex">
											{Array.from({ length: 5 }, (_, i) => (
												<Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
											))}
										</div>
										<span className="text-gray-600 text-sm">4.9/5 (105 reviews)</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
