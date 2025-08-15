import { Search, ShoppingCart, Truck, CheckCircle, Shield, Clock, Award } from "lucide-react"

export default function HowItWorks() {
	const steps = [
		{
			icon: Search,
			title: "1. Zoek & Selecteer",
			description: "Bekijk ons uitgebreide assortiment van gecertificeerde medicijnen. Alle producten zijn voorzien van gedetailleerde informatie, bijwerkingen en gebruiksinstructies.",
			number: "01"
		},
		{
			icon: ShoppingCart,
			title: "2. Veilig Bestellen",
			description: "Voeg uw gewenste producten toe aan de winkelwagen en voltooi uw bestelling met onze versleutelde betaalmethoden. Uw gegevens zijn volledig beveiligd.",
			number: "02"
		},
		{
			icon: Truck,
			title: "3. Discrete Levering",
			description: "Uw bestelling wordt binnen 24-48 uur discreet bij u thuis afgeleverd. Alle pakketten zijn volledig anoniem verpakt voor maximale privacy.",
			number: "03"
		},
		{
			icon: CheckCircle,
			title: "4. Geniet van Resultaten",
			description: "Begin met uw behandeling en ervaar de voordelen van onze hoogwaardige producten. Ons team van apothekers staat 24/7 voor u klaar.",
			number: "04"
		}
	]

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-20">
				<div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
					<Clock className="w-4 h-4 mr-2" />
					Eenvoudig & Veilig Proces
				</div>
				<h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
					Hoe Het <span className="text-gray-900">Werkt</span>
				</h2>
				<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
					In slechts 4 eenvoudige stappen heeft u uw medicijnen thuis.
					Ons proces is ontworpen voor maximale veiligheid, privacy en gebruiksgemak.
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
				{steps.map((step, index) => {
					const IconComponent = step.icon
					return (
						<div key={index} className="relative group">
							{/* Connection Line */}
							{index < steps.length - 1 && (
								<div className="hidden lg:block absolute top-12 left-full w-full h-1 bg-gray-200 z-0"></div>
							)}

							<div className="relative z-10 bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 text-center">
								{/* Step Number */}
								<div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
									<div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-lg">
										{step.number}
									</div>
								</div>

								{/* Icon */}
								<div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
									<IconComponent className="w-10 h-10 text-gray-700" />
								</div>

								<h3 className="text-xl font-bold text-gray-900 mb-4">
									{step.title}
								</h3>
								<p className="text-gray-600 leading-relaxed">
									{step.description}
								</p>
							</div>
						</div>
					)
				})}
			</div>

			{/* Additional Benefits */}
			<div className="bg-gray-50 rounded-2xl p-12 border border-gray-200">
				<div className="text-center mb-12">
					<h3 className="text-3xl font-bold text-gray-900 mb-4">Waarom Kiezen voor ZonderRecepts?</h3>
					<p className="text-gray-600 text-lg">Onze unieke voordelen die ons onderscheiden van andere online apotheken</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					<div className="text-center">
						<div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Shield className="w-8 h-8 text-gray-700" />
						</div>
						<h4 className="text-xl font-bold text-gray-900 mb-2">Geen Recept Nodig</h4>
						<p className="text-gray-600">
							Alle producten zijn receptvrij verkrijgbaar en voldoen aan EU-standaarden
						</p>
					</div>
					<div className="text-center">
						<div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Award className="w-8 h-8 text-gray-700" />
						</div>
						<h4 className="text-xl font-bold text-gray-900 mb-2">100% Veilig</h4>
						<p className="text-gray-600">
							SSL-versleuteling en veilige betalingen voor maximale beveiliging
						</p>
					</div>
					<div className="text-center">
						<div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Truck className="w-8 h-8 text-gray-700" />
						</div>
						<h4 className="text-xl font-bold text-gray-900 mb-2">Discrete Verpakking</h4>
						<p className="text-gray-600">
							Anonieme verzending voor uw privacy en discretie
						</p>
					</div>
				</div>
			</div>
		</div>
	)
} 