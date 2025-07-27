import { ArrowRight, Star, Truck, Shield, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HeroBanner() {
	return (
		<section className="bg-gradient-to-r from-green-50 to-blue-50 py-16">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid lg:grid-cols-1 gap-12 items-center">
					{/* Content */}
					<div>
						<div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
							<Star className="w-4 h-4 mr-2 fill-current" />
							Nederland's & België #1 Online Apotheek
						</div>

						<h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
							Bestel <span className="text-green-600">Medicijnen</span> <span className="text-green-600 block">Zonder Recept</span>
						</h1>

						<p className="text-xl text-gray-600 mb-8 leading-relaxed">
							Onze Producten. Wij bieden een breed assortiment van hoogwaardige producten, zorgvuldig geselecteerd en met uitgebreide informatie per product.

						</p>

						{/* CTA Buttons */}
						<div className="flex flex-col sm:flex-row gap-4 mb-12">
							<Link href={"/medicijnen"} className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center">
								Shop Nu
								<ArrowRight className="ml-2 w-5 h-5" />
							</Link>

						</div>

					</div>



				</div>
			</div>
		</section>
	)
}
