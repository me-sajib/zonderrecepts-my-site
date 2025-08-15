"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle, Mail, Phone, MessageCircle, Shield, Truck, Clock, Award } from "lucide-react"

const faqData = [
	{
		question: "Hoe plaats ik een bestelling?",
		answer: "Voeg het gewenste product toe aan uw winkelwagen en ga naar de checkout. Vul uw gegevens in en kies uw betaalmethode. U ontvangt direct een bevestiging per e-mail.",
		category: "Bestellen",
		icon: "shopping"
	},
	{
		question: "Welke betaalmethoden accepteren jullie?",
		answer: "Wij accepteren bankoverschrijving en iDEAL. Alle betalingen worden veilig verwerkt met SSL-versleuteling voor maximale beveiliging van uw gegevens.",
		category: "Betaling",
		icon: "payment"
	},
	{
		question: "Hoe lang duurt de levering?",
		answer: "Standaard levering duurt 1-2 werkdagen binnen Nederland. Voor België en Duitsland is dit 2-3 werkdagen. Express levering is beschikbaar voor een extra toeslag.",
		category: "Levering",
		icon: "delivery"
	},
	{
		question: "Wat zijn de verzendkosten?",
		answer: "Verzendkosten zijn €5,00 voor Nederland en €7,50 voor België en Duitsland. Gratis verzending vanaf €200. Express levering kost €15,00 extra.",
		category: "Levering",
		icon: "delivery"
	},
	{
		question: "Zijn jullie medicijnen echt?",
		answer: "Ja, wij verkopen alleen originele medicijnen van erkende fabrikanten. Alle producten worden gecontroleerd op kwaliteit en voldoen aan EU-standaarden.",
		category: "Kwaliteit",
		icon: "quality"
	},
	{
		question: "Heb ik een recept nodig?",
		answer: "Nee, u heeft geen recept nodig voor onze producten. Wij bieden medicijnen aan die zonder recept verkrijgbaar zijn en voldoen aan alle wettelijke vereisten.",
		category: "Recept",
		icon: "prescription"
	},
	{
		question: "Kan ik mijn bestelling retourneren?",
		answer: "Vanwege de aard van medicijnen kunnen wij helaas geen retouren accepteren, tenzij het product beschadigd is aangekomen. In dat geval nemen wij direct contact met u op.",
		category: "Retour",
		icon: "return"
	},
	{
		question: "Hoe wordt mijn bestelling verpakt?",
		answer: "Alle bestellingen worden discreet verpakt in neutrale enveloppen zonder merkvermelding voor uw privacy. De verpakking geeft geen indicatie van de inhoud.",
		category: "Privacy",
		icon: "privacy"
	},
	{
		question: "Krijg ik korting bij grote bestellingen?",
		answer: "Ja, wij bieden automatische kortingen bij grotere hoeveelheden. De korting wordt berekend bij het afrekenen en kan oplopen tot 25% bij grote bestellingen.",
		category: "Korting",
		icon: "discount"
	},
	{
		question: "Hoe veilig zijn mijn gegevens?",
		answer: "Uw privacy is belangrijk voor ons. Alle gegevens worden veilig opgeslagen met SSL-versleuteling en nooit gedeeld met derden. Wij voldoen aan de AVG-richtlijnen.",
		category: "Privacy",
		icon: "privacy"
	},
	{
		question: "Wat als ik bijwerkingen ervaar?",
		answer: "Stop direct met het gebruik en neem contact op met uw arts. Lees altijd de bijsluiter voor gebruik en raadpleeg bij twijfel een medisch professional.",
		category: "Gezondheid",
		icon: "health"
	},
	{
		question: "Is jullie website veilig?",
		answer: "Ja, onze website gebruikt de nieuwste SSL-versleuteling en beveiligingsprotocollen. Wij zijn gecertificeerd en regelmatig gecontroleerd op veiligheid.",
		category: "Veiligheid",
		icon: "security"
	}
]

const categories = [
	{ name: "Alle", icon: HelpCircle, color: "from-blue-500 to-indigo-600" },
	{ name: "Bestellen", icon: Award, color: "from-emerald-500 to-teal-600" },
	{ name: "Levering", icon: Truck, color: "from-purple-500 to-pink-600" },
	{ name: "Privacy", icon: Shield, color: "from-orange-500 to-red-600" },
	{ name: "Kwaliteit", icon: Award, color: "from-green-500 to-emerald-600" }
]

export default function FAQ() {
	const [openItems, setOpenItems] = useState({})
	const [selectedCategory, setSelectedCategory] = useState("Alle")

	const toggleItem = (index) => {
		setOpenItems((prev) => ({
			...prev,
			[index]: !prev[index],
		}))
	}

	const filteredFaqs = selectedCategory === "Alle"
		? faqData
		: faqData.filter(faq => faq.category === selectedCategory)

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
			{/* Background Elements */}
			<div className="absolute inset-0">
				<div className="absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-30"></div>
				<div className="absolute bottom-20 right-10 w-40 h-40 bg-green-100 rounded-full opacity-20"></div>
				<div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-100 rounded-full opacity-25"></div>
			</div>

			<div className="relative z-10 py-24">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					{/* Hero Section */}
					<div className="text-center mb-20">
						<div className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg">
							<HelpCircle className="w-4 h-4 mr-2" />
							Veelgestelde Vragen
						</div>
						<h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
							Vind Snel <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Antwoorden</span>
						</h1>
						<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
							Hier vindt u antwoorden op de meest gestelde vragen over onze producten,
							bestellingen, levering en privacy. Kunt u het antwoord niet vinden? Neem dan contact met ons op.
						</p>
					</div>

					{/* Category Filter */}
					<div className="mb-16">
						<div className="flex flex-wrap justify-center gap-4">
							{categories.map((category, index) => {
								const IconComponent = category.icon
								const isActive = selectedCategory === category.name

								return (
									<button
										key={index}
										onClick={() => setSelectedCategory(category.name)}
										className={`flex items-center px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${isActive
											? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
											: 'bg-white text-gray-600 hover:bg-gray-50 shadow-md hover:shadow-lg'
											}`}
									>
										<IconComponent className="w-5 h-5 mr-2" />
										{category.name}
									</button>
								)
							})}
						</div>
					</div>

					{/* FAQ Items */}
					<div className="max-w-4xl mx-auto mb-20">
						<div className="space-y-6">
							{filteredFaqs.map((faq, index) => {
								const isOpen = openItems[index]

								return (
									<div key={index} className="group">
										<div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
											<button
												onClick={() => toggleItem(index)}
												className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 transition-all duration-300"
											>
												<div className="flex items-center">
													<div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
														<HelpCircle className="w-6 h-6 text-white" />
													</div>
													<div>
														<h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
															{faq.question}
														</h3>
														<div className="inline-flex items-center bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
															{faq.category}
														</div>
													</div>
												</div>
												<div className="flex-shrink-0">
													{isOpen ? (
														<ChevronUp className="w-6 h-6 text-blue-600 transition-transform duration-300" />
													) : (
														<ChevronDown className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-all duration-300" />
													)}
												</div>
											</button>

											{isOpen && (
												<div className="px-8 pb-6">
													<div className="border-t border-gray-100 pt-6">
														<p className="text-gray-600 leading-relaxed text-lg">
															{faq.answer}
														</p>
													</div>
												</div>
											)}
										</div>
									</div>
								)
							})}
						</div>
					</div>

					{/* Contact Section */}

				</div>
			</div>
		</div>
	)
}
