import { Pill, Heart, Baby, Dumbbell, Sparkles, Stethoscope } from "lucide-react"
import Link from "next/link"

export default function ProductCategories() {
	const categories = [
		{
			icon: Pill,
			title: "Medicijnen",
			description: "Pijnstillers, verkoudheid, maag & darm",
			products: "500+ producten",
			color: "from-blue-500 to-blue-600",
			bgColor: "bg-blue-50",
		},
		{
			icon: Heart,
			title: "Slaap & Gezondheid",
			description: "Slaapmiddelen, stressreductie, vitamines",
			products: "250+ producten",
			color: "from-green-500 to-green-600",
			bgColor: "bg-green-50",

		},
		{
			icon: Sparkles,
			title: "Pain & Verzorging",
			description: "Huidverzorging, haarverzorging, mondverzorging",
			products: "300+ producten",
			color: "from-purple-500 to-purple-600",
			bgColor: "bg-purple-50",
		},

	]

	return (
		<section className="py-20 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="text-center mb-16">
					<h2 className="text-4xl font-bold text-gray-900 mb-4">Shop per Categorie</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">
						Vind snel wat u zoekt in onze uitgebreide collectie medicijnen en gezondheidsproducten
					</p>
				</div>

				{/* Categories Grid */}
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{categories.map((category, index) => (
						<div
							key={index}
							className={`${category.bgColor} rounded-2xl p-8 hover:shadow-lg transition-all duration-300 cursor-pointer group`}
						>
							<div
								className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
							>
								<category.icon className="w-8 h-8 text-white" />
							</div>

							<h3 className="text-2xl font-bold text-gray-900 mb-3">{category.title}</h3>
							<p className="text-gray-600 mb-4 leading-relaxed">{category.description}</p>

							<div className="flex justify-between items-center">
								<span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full">{category.products}</span>
								<Link href={"/medicijnen"} className="text-gray-700 hover:text-gray-900 font-medium group-hover:translate-x-1 transition-transform">
									Bekijk alle →
								</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
