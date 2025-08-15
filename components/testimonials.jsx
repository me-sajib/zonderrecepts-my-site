import { Star, Quote, MapPin } from "lucide-react"

export default function Testimonials() {
	const testimonials = [
		{
			name: "Mark J.",
			location: "Amsterdam, Nederland",
			rating: 5,
			text: "Uitstekende service! De medicijnen kwamen discreet verpakt binnen 2 dagen aan. Zeer tevreden met de kwaliteit en de snelle levering.",
			product: "Slaapmedicatie"
		},
		{
			name: "Sarah L.",
			location: "Rotterdam, Nederland",
			rating: 5,
			text: "Fantastische ervaring. Het bestellen was eenvoudig en de klantenservice was zeer behulpzaam. Aanbevolen!",
			product: "Slaapmedicatie"
		},
		{
			name: "Peter K.",
			location: "Utrecht, Nederland",
			rating: 5,
			text: "Betrouwbare online apotheek. Alle producten zijn van hoge kwaliteit en de prijzen zijn eerlijk. Zal zeker weer bestellen.",
			product: "Slaapmedicatie"
		},
		{
			name: "Lisa M.",
			location: "Den Haag, Nederland",
			rating: 5,
			text: "Zeer professionele service. De website is gebruiksvriendelijk en de producten zijn precies zoals beschreven.",
			product: "Slaapmedicatie"
		},
		{
			name: "Thomas B.",
			location: "Eindhoven, Nederland",
			rating: 5,
			text: "Snelle levering en discrete verpakking. De medicijnen werken perfect en de prijzen zijn concurrerend.",
			product: "Mentale gezondheid"
		},
		{
			name: "Emma V.",
			location: "Groningen, Nederland",
			rating: 5,
			text: "Eindelijk een betrouwbare online apotheek! De kwaliteit is uitstekend en de service is top. Zeer aanbevolen.",
			product: "Energie supplementen"
		},
		{
			name: "Jan D.",
			location: "Antwerpen, België",
			rating: 5,
			text: "Perfecte service voor Belgische klanten. Snelle levering en discrete verpakking. Zeer tevreden!",
			product: "Erectie medicatie"
		},
		{
			name: "Marie L.",
			location: "Brussel, België",
			rating: 5,
			text: "Uitstekende kwaliteit en snelle levering. De website is gebruiksvriendelijk en de prijzen zijn eerlijk.",
			product: "Slaapmedicatie"
		}
	]

	const renderStars = (rating) => {
		return Array.from({ length: 5 }, (_, i) => (
			<Star
				key={i}
				className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
			/>
		))
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-16">
				<div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
					<Star className="w-4 h-4 mr-2 fill-current" />
					Klanten Reviews
				</div>
				<h2 className="text-4xl font-bold text-gray-900 mb-4">
					Wat Onze Klanten Zeggen
				</h2>
				<p className="text-xl text-gray-600 max-w-3xl mx-auto">
					Meer dan 10.000 tevreden klanten vertrouwen op onze service.
					Lees wat zij zeggen over hun ervaring met ZonderRecepts.
				</p>
			</div>

			{/* Prominent Rating Display */}
			<div className="mb-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
				<div className="max-w-4xl mx-auto text-center">
					<div className="flex items-center justify-center mb-4">
						{renderStars(5)}
						<span className="ml-3 text-3xl font-bold text-gray-900">4.9</span>
						<span className="ml-2 text-xl text-gray-600">/ 5</span>
					</div>
					<h3 className="text-2xl font-bold text-gray-900 mb-2">
						Uitstekende Klanttevredenheid
					</h3>
					<p className="text-gray-600 mb-6 text-lg">
						Op basis van <span className="font-bold">105 reviews</span> van klanten uit Nederland en België
					</p>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
						<div>
							<div className="text-3xl font-bold text-gray-900">98%</div>
							<div className="text-gray-600 text-sm">Tevreden klanten</div>
						</div>
						<div>
							<div className="text-3xl font-bold text-gray-900">24/7</div>
							<div className="text-gray-600 text-sm">Klantenservice</div>
						</div>
						<div>
							<div className="text-3xl font-bold text-gray-900">1-3</div>
							<div className="text-gray-600 text-sm">Dagen levering</div>
						</div>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{testimonials.map((testimonial, index) => (
					<div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200">
						<div className="flex items-center mb-4">
							<div className="flex mr-2">
								{renderStars(testimonial.rating)}
							</div>
							<span className="text-sm text-gray-500">
								{testimonial.rating}.0
							</span>
						</div>

						<div className="mb-6">
							<Quote className="w-8 h-8 text-gray-300 mb-4" />
							<p className="text-gray-600 leading-relaxed italic">
								"{testimonial.text}"
							</p>
						</div>

						<div className="flex items-center justify-between">
							<div>
								<div className="font-semibold text-gray-900">
									{testimonial.name}
								</div>
								<div className="flex items-center text-sm text-gray-500">
									<MapPin className="w-3 h-3 mr-1" />
									{testimonial.location}
								</div>
							</div>
							<div className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
								{testimonial.product}
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Additional Trust Indicators */}
			<div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
				<div className="text-center">
					<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200">
						<Star className="w-8 h-8 text-gray-700 fill-current" />
					</div>
					<div className="text-2xl font-bold text-gray-900">4.9/5</div>
					<div className="text-gray-600">Gemiddelde rating</div>
				</div>
				<div className="text-center">
					<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200">
						<MapPin className="w-8 h-8 text-gray-700" />
					</div>
					<div className="text-2xl font-bold text-gray-900">10K+</div>
					<div className="text-gray-600">Tevreden klanten</div>
				</div>
				<div className="text-center">
					<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200">
						<Quote className="w-8 h-8 text-gray-700" />
					</div>
					<div className="text-2xl font-bold text-gray-900">105</div>
					<div className="text-gray-600">Reviews</div>
				</div>
				<div className="text-center">
					<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200">
						<Star className="w-8 h-8 text-gray-700 fill-current" />
					</div>
					<div className="text-2xl font-bold text-gray-900">98%</div>
					<div className="text-gray-600">Aanbevelingsgraad</div>
				</div>
			</div>
		</div>
	)
} 