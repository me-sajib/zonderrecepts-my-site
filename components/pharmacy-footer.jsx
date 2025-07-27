import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export default function PharmacyFooter() {
	return (
		<footer className="bg-gray-900 text-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{/* Company Info */}
					<div>
						<div className="flex items-center mb-4">

							<div>
								<Image src={"/images/logo/logo.png"} alt="ZonderRecepts Logo" width={150} height={40} className="h-10" />
							</div>
						</div>
						<p className="text-gray-400 mb-4 leading-relaxed">
							Uw betrouwbare online apotheek voor medicijnen, vitamines en gezondheidsproducten. Veilig, snel en
							betaalbaar.
						</p>
					</div>

					{/* Product Categories */}
					<div>
						<h4 className="text-lg font-semibold mb-4">Producten</h4>
						<ul className="space-y-2">
							<li>
								<a href="/medicijnen" className="text-gray-400 hover:text-white transition-colors">
									Medicijnen
								</a>
							</li>
							<li>
								<a href="/medicijnen" className="text-gray-400 hover:text-white transition-colors">
									Slaap & Gezondheid
								</a>
							</li>
							<li>
								<a href="/medicijnen" className="text-gray-400 hover:text-white transition-colors">
									Pain & Verzorging
								</a>
							</li>
						</ul>
					</div>



					{/* Contact Info */}
					<div>
						<h4 className="text-lg font-semibold mb-4">Contact</h4>
						<div className="space-y-3">
							<div className="flex items-center space-x-3">
								<Mail className="w-4 h-4 text-green-400" />
								<span className="text-gray-400">info@zonderrecepts.com</span>
							</div>
						</div>
					</div>
				</div>

				{/* Trust Indicators */}
				<div className="border-t border-gray-800 mt-8 pt-8">


					{/* Bottom Bar */}
					<div className="flex flex-col md:flex-row justify-between items-center">
						<p className="text-gray-400 text-sm mb-4 md:mb-0">© 2025 ZonderRecepts. Alle rechten voorbehouden.</p>
						<div className="flex space-x-6 text-sm">
							{/* <a href="#" className="text-gray-400 hover:text-white transition-colors">
								Privacybeleid
							</a> */}
							<a href="/veelgestelde-vragen" className="text-gray-400 hover:text-white transition-colors">
								Veelgestelde Vragen
							</a>

						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}
