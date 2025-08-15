import { Shield, Truck, Clock, Award, Users, Heart, Pill, Cross } from "lucide-react"

export default function TrustSection() {
	const trustFeatures = [
		{
			icon: Pill,
			title: "Gecertificeerde Medicijnen",
			description: "Alle producten voldoen aan EU-standaarden en zijn goedgekeurd door de Nederlandse gezondheidsautoriteiten"
		},
		{
			icon: Shield,
			title: "100% Veilige Transacties",
			description: "SSL-versleuteling en veilige betaalmethoden voor maximale beveiliging van uw gegevens"
		},
		{
			icon: Truck,
			title: "Discrete & Snelle Levering",
			description: "Binnen 24-48 uur discreet bij u thuis, volledig anoniem verpakt voor uw privacy"
		},
		{
			icon: Cross,
			title: "Professioneel Advies",
			description: "Ons team van gecertificeerde apothekers staat 24/7 voor u klaar met deskundig advies"
		}
	]

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-20">
				<div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
					<Award className="w-4 h-4 mr-2" />
					Al 5+ Jaar Betrouwbaar
				</div>
				<h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
					Waarom <span className="text-gray-900">ZonderRecepts</span>?
				</h2>
				<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
					Als pionier in online farmacie bieden wij al meer dan 5 jaar veilige, betrouwbare en discrete service.
					Onze missie is om toegang tot kwaliteitsmedicijnen voor iedereen mogelijk te maken, met de hoogste standaarden van veiligheid en privacy.
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
				{trustFeatures.map((feature, index) => {
					const IconComponent = feature.icon
					return (
						<div key={index} className="group">
							<div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200">
								<div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
									<IconComponent className="w-8 h-8 text-gray-700" />
								</div>
								<h3 className="text-2xl font-bold text-gray-900 mb-4">
									{feature.title}
								</h3>
								<p className="text-gray-600 leading-relaxed text-lg">
									{feature.description}
								</p>
							</div>
						</div>
					)
				})}
			</div>

			{/* Statistics with clean design */}
			<div className="bg-gray-50 rounded-2xl p-12 border border-gray-200">
				<div className="text-center mb-12">
					<h3 className="text-3xl font-bold text-gray-900 mb-4">Onze Prestaties in Cijfers</h3>
					<p className="text-gray-600 text-lg">Vertrouwd door duizenden klanten in Nederland en België</p>
				</div>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
					<div className="text-center">
						<div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Users className="w-10 h-10 text-gray-700" />
						</div>
						<div className="text-4xl font-bold text-gray-900 mb-2">50K+</div>
						<div className="text-gray-600">Tevreden Klanten</div>
					</div>
					<div className="text-center">
						<div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Clock className="w-10 h-10 text-gray-700" />
						</div>
						<div className="text-4xl font-bold text-gray-900 mb-2">5+</div>
						<div className="text-gray-600">Jaren Ervaring</div>
					</div>
					<div className="text-center">
						<div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Pill className="w-10 h-10 text-gray-700" />
						</div>
						<div className="text-4xl font-bold text-gray-900 mb-2">1000+</div>
						<div className="text-gray-600">Producten</div>
					</div>
					<div className="text-center">
						<div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-200">
							<Heart className="w-10 h-10 text-gray-700" />
						</div>
						<div className="text-4xl font-bold text-gray-900 mb-2">99.8%</div>
						<div className="text-gray-600">Tevredenheid</div>
					</div>
				</div>
			</div>
		</div>
	)
} 