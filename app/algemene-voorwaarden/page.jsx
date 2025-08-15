import { Shield, Lock, Eye, FileText, CheckCircle, AlertTriangle, Clock, Users, Mail, Phone } from "lucide-react"

export default function AlgemeneVoorwaarden() {
	const sections = [
		{
			title: "Bedrijfsgegevens",
			icon: Shield,
			content: [
				"ZonderRecepts B.V.",
				"Voorbeeldstraat 123, 1234 AB Amsterdam",
				"E-mail: info@zonderrecepts.com",
				"Telefoon: +31 20 123 4567",
				"KVK-nummer: 12345678",
				"BTW-nummer: NL123456789B01"
			],
			accent: "from-blue-500 to-indigo-600"
		},
		{
			title: "Prijzen en Betaling",
			icon: Lock,
			content: [
				"Alle prijzen zijn inclusief BTW en exclusief verzendkosten.",
				"Prijzen kunnen wijzigen zonder voorafgaande kennisgeving.",
				"Betaling dient binnen 14 dagen na bestelling te geschieden via iDEAL of bankoverschrijving.",
				"Alle betalingen worden veilig verwerkt met SSL-versleuteling."
			],
			accent: "from-emerald-500 to-teal-600"
		},
		{
			title: "Levering",
			icon: Clock,
			content: [
				"Bestellingen worden binnen 1-2 werkdagen verzonden.",
				"Leveringstijd is 2-5 werkdagen binnen Nederland.",
				"Voor België en Duitsland: 3-7 werkdagen.",
				"Bij vertraging wordt u hiervan op de hoogte gesteld.",
				"Alle pakketten worden discreet verpakt voor uw privacy."
			],
			accent: "from-purple-500 to-pink-600"
		},
		{
			title: "Herroepingsrecht",
			icon: CheckCircle,
			content: [
				"U heeft 14 dagen bedenktijd na ontvangst van uw bestelling.",
				"Producten dienen ongebruikt en in originele verpakking te worden geretourneerd.",
				"Uitgesloten van retour:",
				"• Geopende geneesmiddelen",
				"• Producten die om hygiënische redenen niet kunnen worden teruggenomen",
				"• Producten die snel bederven"
			],
			accent: "from-green-500 to-emerald-600"
		},
		{
			title: "Garantie",
			icon: Shield,
			content: [
				"Alle producten voldoen aan de wettelijke garantievoorwaarden.",
				"Bij gebreken kunt u binnen 2 jaar na aankoop contact met ons opnemen.",
				"Wij bieden reparatie, vervanging of terugbetaling.",
				"Alle producten zijn origineel en van erkende fabrikanten."
			],
			accent: "from-orange-500 to-red-600"
		},
		{
			title: "Klachten",
			icon: Mail,
			content: [
				"Klachten kunnen worden ingediend via e-mail of telefoon.",
				"Wij reageren binnen 14 dagen op uw klacht.",
				"Wij streven naar een snelle en bevredigende oplossing.",
				"Bij geschillen kunt u terecht bij de Geschillencommissie."
			],
			accent: "from-indigo-500 to-purple-600"
		},
		{
			title: "Medische Disclaimer",
			icon: AlertTriangle,
			content: [
				"Belangrijk: Deze website vervangt geen medisch advies.",
				"Raadpleeg altijd een arts bij twijfel.",
				"Producten zijn alleen bedoeld voor personen van 18 jaar en ouder.",
				"Gebruik geneesmiddelen altijd volgens de bijsluiter.",
				"Stop bij bijwerkingen en neem contact op met uw arts."
			],
			accent: "from-red-500 to-pink-600"
		},
		{
			title: "Aansprakelijkheid",
			icon: FileText,
			content: [
				"ZonderRecepts B.V. is niet aansprakelijk voor schade door onjuist gebruik van producten.",
				"De consument is zelf verantwoordelijk voor het juiste gebruik van geneesmiddelen.",
				"Wij zijn niet aansprakelijk voor indirecte schade.",
				"Onze aansprakelijkheid is beperkt tot de waarde van de bestelling."
			],
			accent: "from-gray-500 to-gray-600"
		},
		{
			title: "Toepasselijk Recht",
			icon: Users,
			content: [
				"Op alle overeenkomsten is Nederlands recht van toepassing.",
				"Geschillen worden voorgelegd aan de bevoegde rechter in Amsterdam.",
				"EU-consumentenrechten zijn van toepassing.",
				"Wij voldoen aan alle Nederlandse en EU-wetgeving."
			],
			accent: "from-teal-500 to-cyan-600"
		}
	]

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
						<div className="inline-flex items-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg">
							<FileText className="w-4 h-4 mr-2" />
							Algemene Voorwaarden
						</div>
						<h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
							Algemene <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Voorwaarden</span>
						</h1>
						<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
							Lees hier onze algemene voorwaarden voor het gebruik van onze diensten.
							Deze voorwaarden zijn van toepassing op alle bestellingen en diensten van ZonderRecepts.
						</p>
					</div>

					{/* Important Notice */}
					<div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white mb-16 relative overflow-hidden">
						<div className="absolute inset-0 opacity-10">
							<div className="absolute inset-0" style={{
								backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
							}}></div>
						</div>
						<div className="relative z-10 flex items-center">
							<AlertTriangle className="w-12 h-12 mr-6 flex-shrink-0" />
							<div>
								<h2 className="text-2xl font-bold mb-2">Belangrijke Medische Disclaimer</h2>
								<p className="text-orange-100 text-lg">
									Deze website vervangt geen medisch advies. Raadpleeg altijd een arts bij twijfel.
									Producten zijn alleen bedoeld voor personen van 18 jaar en ouder.
								</p>
							</div>
						</div>
					</div>

					{/* Terms Sections */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
						{sections.map((section, index) => {
							const IconComponent = section.icon
							return (
								<div key={index} className="group">
									<div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden group-hover:scale-105">
										<div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${section.accent} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 -translate-y-16 translate-x-16`}></div>

										<div className="relative z-10">
											<div className="flex items-center mb-6">
												<div className={`w-16 h-16 bg-gradient-to-br ${section.accent} rounded-2xl flex items-center justify-center mr-4 shadow-lg`}>
													<IconComponent className="w-8 h-8 text-white" />
												</div>
												<h2 className="text-2xl font-bold text-gray-900">
													{section.title}
												</h2>
											</div>

											<div className="space-y-3">
												{section.content.map((item, itemIndex) => (
													<div key={itemIndex} className="flex items-start">
														{item.startsWith('•') ? (
															<>
																<div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
																<p className="text-gray-600 leading-relaxed">
																	{item.substring(1).trim()}
																</p>
															</>
														) : (
															<p className="text-gray-600 leading-relaxed">
																{item}
															</p>
														)}
													</div>
												))}
											</div>
										</div>
									</div>
								</div>
							)
						})}
					</div>

					{/* Contact Information */}
					<div className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 rounded-3xl p-12 text-white relative overflow-hidden">
						<div className="absolute inset-0 opacity-10">
							<div className="absolute inset-0" style={{
								backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
							}}></div>
						</div>

						<div className="relative z-10">


							<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
								<div className="text-center group">
									<div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
										<Mail className="w-8 h-8 text-white" />
									</div>
									<h3 className="text-xl font-bold mb-2">E-mail</h3>
									<p className="text-blue-200 mb-4">info@zonderrecepts.com</p>
									<a
										href="mailto:info@zonderrecepts.com"
										className="inline-block bg-white text-gray-900 px-6 py-2 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
									>
										Stuur E-mail
									</a>
								</div>

								<div className="text-center group">
									<div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
										<Phone className="w-8 h-8 text-white" />
									</div>
									<h3 className="text-xl font-bold mb-2">Telefoon</h3>
									<p className="text-blue-200 mb-4">+31 20 123 4567</p>
									<a
										href="tel:+31201234567"
										className="inline-block bg-white text-gray-900 px-6 py-2 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
									>
										Bel Nu
									</a>
								</div>

								<div className="text-center group">
									<div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
										<FileText className="w-8 h-8 text-white" />
									</div>
									<h3 className="text-xl font-bold mb-2">Klachten</h3>
									<p className="text-blue-200 mb-4">Geschillencommissie</p>
									<a
										href="/veelgestelde-vragen"
										className="inline-block bg-white text-gray-900 px-6 py-2 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
									>
										FAQ Bekijken
									</a>
								</div>
							</div>
						</div>
					</div>

					{/* Last Updated */}
					<div className="text-center mt-12">
						<div className="inline-flex items-center bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-medium">
							<Clock className="w-4 h-4 mr-2" />
							Laatst bijgewerkt: Juni 2025
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
