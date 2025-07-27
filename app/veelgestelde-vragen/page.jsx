"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqData = [
	{
		question: "Hoe plaats ik een bestelling?",
		answer:
			"Voeg het gewenste product toe aan uw winkelwagen en ga naar de checkout. Vul uw gegevens in en kies uw betaalmethode.",
	},
	{
		question: "Welke betaalmethoden accepteren jullie?",
		answer: "Wij accepteren bankoverschrijving. Alle betalingen worden veilig verwerkt.",
	},
	{
		question: "Hoe lang duurt de levering?",
		answer: "Standaard levering duurt 1-2 werkdagen binnen Nederland. Voor België en Duitsland is dit 2-3 werkdagen.",
	},
	{
		question: "Wat zijn de verzendkosten?",
		answer: "Verzendkosten zijn €5,00 voor Nederland en €7,50 voor België en Duitsland. Gratis verzending vanaf €50.",
	},
	{
		question: "Zijn jullie medicijnen echt?",
		answer:
			"Ja, wij verkopen alleen originele medicijnen van erkende fabrikanten. Alle producten worden gecontroleerd op kwaliteit.",
	},
	{
		question: "Heb ik een recept nodig?",
		answer:
			"Nee, u heeft geen recept nodig voor onze producten. Wij bieden medicijnen aan die zonder recept verkrijgbaar zijn.",
	},
	{
		question: "Kan ik mijn bestelling retourneren?",
		answer:
			"Vanwege de aard van medicijnen kunnen wij helaas geen retouren accepteren, tenzij het product beschadigd is aangekomen.",
	},
	{
		question: "Hoe wordt mijn bestelling verpakt?",
		answer: "Alle bestellingen worden discreet verpakt in neutrale enveloppen zonder merkvermelding voor uw privacy.",
	},
	{
		question: "Krijg ik korting bij grote bestellingen?",
		answer:
			"Ja, wij bieden automatische kortingen bij grotere hoeveelheden. De korting wordt berekend bij het afrekenen.",
	},
	{
		question: "Hoe veilig zijn mijn gegevens?",
		answer: "Uw privacy is belangrijk voor ons. Alle gegevens worden veilig opgeslagen en nooit gedeeld met derden.",
	},
]

export default function FAQ() {
	const [openItems, setOpenItems] = useState({})

	const toggleItem = (index) => {
		setOpenItems((prev) => ({
			...prev,
			[index]: !prev[index],
		}))
	}

	return (
		<div className="min-h-screen bg-gray-50 py-12">
			<div className="container mx-auto px-4">
				<div className="max-w-3xl mx-auto">
					<div className="text-center mb-12">
						<h1 className="text-4xl font-bold text-gray-900 mb-4">Veelgestelde Vragen</h1>
						<p className="text-xl text-gray-600">Vind snel antwoorden op de meest gestelde vragen</p>
					</div>

					<div className="bg-white rounded-lg shadow-sm">
						{faqData.map((faq, index) => {
							const isOpen = openItems[index]

							return (
								<div key={index} className="border-b border-gray-200 last:border-b-0">
									<button
										onClick={() => toggleItem(index)}
										className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
									>
										<span className="font-medium text-gray-900 pr-4">{faq.question}</span>
										{isOpen ? (
											<ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
										) : (
											<ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
										)}
									</button>

									{isOpen && (
										<div className="px-6 pb-4">
											<p className="text-gray-600 leading-relaxed">{faq.answer}</p>
										</div>
									)}
								</div>
							)
						})}
					</div>

					<div className="mt-12 text-center">
						<h3 className="text-xl font-semibold text-gray-900 mb-4">Nog vragen?</h3>
						<p className="text-gray-600 mb-6">Neem contact met ons op via e-mail</p>
						<a
							href="mailto:info@zonderrecepts.com"
							className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
						>
							Contact opnemen
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}
