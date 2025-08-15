import { Award, Users, Shield, Truck, Clock, Heart, Pill, Cross, Star, CheckCircle } from "lucide-react"

export default function OverOns() {
	const milestones = [
		{
			year: "2008",
			title: "Oprichting",
			description: "ZonderRecepts wordt opgericht als pionier in online farmacie in Nederland",
			icon: Award
		},
		{
			year: "2012",
			title: "Uitbreiding",
			description: "Uitbreiding naar België en Duitsland met volledige EU-certificering",
			icon: Shield
		},
		{
			year: "2016",
			title: "10.000 Klanten",
			description: "Bereiken van 10.000 tevreden klanten en uitbreiding van het productassortiment",
			icon: Users
		},
		{
			year: "2020",
			title: "Digitalisering",
			description: "Lancering van nieuwe website en mobiele app voor optimale gebruikerservaring",
			icon: Truck
		},
		{
			year: "2025",
			title: "50.000+ Klanten",
			description: "Meer dan 50.000 tevreden klanten en marktleider in online farmacie",
			icon: Heart
		}
	]

	const values = [
		{
			icon: Shield,
			title: "Veiligheid & Kwaliteit",
			description: "Alle producten voldoen aan de hoogste EU-standaarden en worden regelmatig gecontroleerd",
			accent: "from-blue-500 to-indigo-600"
		},
		{
			icon: Heart,
			title: "Klanttevredenheid",
			description: "Uw gezondheid en tevredenheid staan centraal in alles wat wij doen",
			accent: "from-red-500 to-pink-600"
		},
		{
			icon: Clock,
			title: "Snelle Service",
			description: "Binnen 24-48 uur discreet bij u thuis, 24/7 klantenservice beschikbaar",
			accent: "from-green-500 to-emerald-600"
		},
		{
			icon: Cross,
			title: "Professioneel Advies",
			description: "Ons team van gecertificeerde apothekers staat voor u klaar met deskundig advies",
			accent: "from-purple-500 to-violet-600"
		}
	]

	const team = [
		{
			name: "Dr. Sarah van der Berg",
			role: "Hoofd Apotheker",
			description: "5+ jaar ervaring in farmacie en medicijnveiligheid",
			accent: "from-emerald-500 to-teal-600"
		},
		{
			name: "Mark Jansen",
			role: "Klantenservice Manager",
			description: "Expert in klanttevredenheid en farmaceutische zorg",
			accent: "from-blue-500 to-indigo-600"
		},
		{
			name: "Lisa de Vries",
			role: "Kwaliteitscontrole",
			description: "Specialist in medicijnkwaliteit en veiligheidsstandaarden",
			accent: "from-purple-500 to-pink-600"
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
						<div className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg">
							<Award className="w-4 h-4 mr-2" />
							Al 5+ Jaar Betrouwbaar
						</div>
						<h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
							Over <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">ZonderRecepts</span>
						</h1>
						<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
							Als pionier in online farmacie zijn wij al meer dan 5 jaar uw betrouwbare partner voor veilige,
							discrete en hoogwaardige medicijnen. Onze missie is om toegang tot kwaliteitsmedicijnen voor iedereen mogelijk te maken.
						</p>
					</div>

					{/* Mission Statement */}
					<div className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 rounded-3xl p-12 text-white mb-20 relative overflow-hidden">
						<div className="absolute inset-0 opacity-10">
							<div className="absolute inset-0" style={{
								backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
							}}></div>
						</div>
						<div className="relative z-10 text-center">
							<h2 className="text-3xl font-bold mb-6">Onze Missie</h2>
							<p className="text-xl text-blue-200 leading-relaxed max-w-4xl mx-auto">
								Wij streven ernaar om toegang tot veilige en betrouwbare medicijnen voor iedereen mogelijk te maken,
								met de hoogste standaarden van kwaliteit, privacy en klantenservice. Uw gezondheid en welzijn staan centraal in alles wat wij doen.
							</p>
						</div>
					</div>

					{/* Values */}
					<div className="mb-20">
						<div className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">Onze Waarden</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								De principes die ons drijven en die wij elke dag naleven
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
							{values.map((value, index) => {
								const IconComponent = value.icon
								return (
									<div key={index} className="group">
										<div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden group-hover:scale-105">
											<div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${value.accent} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 -translate-y-16 translate-x-16`}></div>

											<div className="relative z-10">
												<div className={`w-16 h-16 bg-gradient-to-br ${value.accent} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
													<IconComponent className="w-8 h-8 text-white" />
												</div>
												<h3 className="text-xl font-bold text-gray-900 mb-4">
													{value.title}
												</h3>
												<p className="text-gray-600 leading-relaxed">
													{value.description}
												</p>
											</div>
										</div>
									</div>
								)
							})}
						</div>
					</div>



					{/* Team */}
					<div className="mb-20">
						<div className="text-center mb-16">
							<h2 className="text-4xl font-bold text-gray-900 mb-4">Ons Team</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Ervaren professionals die zich inzetten voor uw gezondheid
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
							{team.map((member, index) => (
								<div key={index} className="group">
									<div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 text-center">
										<div className={`w-20 h-20 bg-gradient-to-br ${member.accent} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
											<Users className="w-10 h-10 text-white" />
										</div>
										<h3 className="text-xl font-bold text-gray-900 mb-2">
											{member.name}
										</h3>
										<div className="text-emerald-600 font-semibold mb-4">
											{member.role}
										</div>
										<p className="text-gray-600 leading-relaxed">
											{member.description}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Statistics */}
					<div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-12 text-white text-center">
						<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
							<div>
								<div className="text-4xl font-bold mb-2">5+</div>
								<div className="text-emerald-100">Jaren Ervaring</div>
							</div>
							<div>
								<div className="text-4xl font-bold mb-2">50K+</div>
								<div className="text-emerald-100">Tevreden Klanten</div>
							</div>
							<div>
								<div className="text-4xl font-bold mb-2">1000+</div>
								<div className="text-emerald-100">Producten</div>
							</div>
							<div>
								<div className="text-4xl font-bold mb-2">99.8%</div>
								<div className="text-emerald-100">Tevredenheid</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
} 