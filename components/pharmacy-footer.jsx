import { Mail, Phone, MapPin, Shield, Truck, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PharmacyFooter() {
	return (
		<footer className="bg-gray-50 border-t border-gray-200">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				{/* Trust Indicators */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
					<div className="flex items-center space-x-3">
						<div className="p-2 bg-blue-100 rounded-lg">
							<Shield className="w-6 h-6 text-blue-600" />
						</div>
						<div>
							<h4 className="font-semibold text-gray-900">Veilig & Betrouwbaar</h4>
							<p className="text-sm text-gray-600">Gecertificeerde producten</p>
						</div>
					</div>
					<div className="flex items-center space-x-3">
						<div className="p-2 bg-blue-100 rounded-lg">
							<Truck className="w-6 h-6 text-blue-600" />
						</div>
						<div>
							<h4 className="font-semibold text-gray-900">Snelle Levering</h4>
							<p className="text-sm text-gray-600">Binnen 1-3 werkdagen</p>
						</div>
					</div>
					<div className="flex items-center space-x-3">
						<div className="p-2 bg-blue-100 rounded-lg">
							<Clock className="w-6 h-6 text-blue-600" />
						</div>
						<div>
							<h4 className="font-semibold text-gray-900">24/7 Support</h4>
							<p className="text-sm text-gray-600">Altijd bereikbaar</p>
						</div>
					</div>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{/* Company Info */}
					<div>
						<div className="flex items-center mb-6">
							<Image
								src={"/images/logo/logo.png"}
								alt="ZonderRecepts Logo"
								width={180}
								height={48}
								className="h-12"
							/>
						</div>
						<p className="text-gray-600 mb-6 leading-relaxed">
							Uw betrouwbare online apotheek voor medicijnen, vitamines en gezondheidsproducten.
							Veilig, snel en betaalbaar met de hoogste kwaliteitsstandaarden.
						</p>
						<div className="flex items-center space-x-3">
							<Mail className="w-5 h-5 text-blue-600" />
							<span className="text-gray-600">info@zonderrecepts.com</span>
						</div>
					</div>

					{/* Product Categories */}
					<div>
						<h4 className="text-lg font-semibold text-gray-900 mb-6">Producten</h4>
						<ul className="space-y-3">
							<li>
								<Link
									href="/medicijnen"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Medicijnen
								</Link>
							</li>
							<li>
								<Link
									href="/medicijnen"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Slaap & Gezondheid
								</Link>
							</li>
							<li>
								<Link
									href="/medicijnen"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Pain & Verzorging
								</Link>
							</li>
							<li>
								<Link
									href="/medicijnen"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Vitamines & Supplementen
								</Link>
							</li>
						</ul>
					</div>

					{/* Customer Service */}
					<div>
						<h4 className="text-lg font-semibold text-gray-900 mb-6">Klantenservice</h4>
						<ul className="space-y-3">
							<li>
								<Link
									href="/veelgestelde-vragen"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Veelgestelde Vragen
								</Link>
							</li>
							<li>
								<Link
									href="/algemene-voorwaarden"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Algemene Voorwaarden
								</Link>
							</li>
							<li>
								<Link
									href="/account"
									className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
								>
									Mijn Account
								</Link>
							</li>
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<h4 className="text-lg font-semibold text-gray-900 mb-6">Contact</h4>
						<div className="space-y-4">
							<div className="flex items-center space-x-3">
								<div className="p-2 bg-blue-100 rounded-lg">
									<Mail className="w-4 h-4 text-blue-600" />
								</div>
								<span className="text-gray-600">info@zonderrecepts.com</span>
							</div>

						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-t border-gray-200 mt-12 pt-8">
					<div className="flex flex-col md:flex-row justify-between items-center">
						<p className="text-gray-500 text-sm mb-4 md:mb-0">
							© 2025 ZonderRecepts. Alle rechten voorbehouden.
						</p>
						<div className="flex space-x-6 text-sm">
							<Link
								href="/algemene-voorwaarden"
								className="text-gray-500 hover:text-blue-600 transition-colors duration-200"
							>
								Algemene voorwaarden
							</Link>
							<Link
								href="/veelgestelde-vragen"
								className="text-gray-500 hover:text-blue-600 transition-colors duration-200"
							>
								Veelgestelde Vragen
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}
