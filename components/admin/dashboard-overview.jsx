"use client"

import { TrendingUp, TrendingDown, Users, Package, ShoppingCart, Euro } from "lucide-react"

export default function DashboardOverview() {
	const stats = [
		{
			title: "Totale Omzet",
			value: "€45,231",
			change: "+12.5%",
			trend: "up",
			icon: Euro,
			color: "green",
		},
		{
			title: "Bestellingen",
			value: "1,234",
			change: "+8.2%",
			trend: "up",
			icon: ShoppingCart,
			color: "blue",
		},
		{
			title: "Klanten",
			value: "892",
			change: "+15.3%",
			trend: "up",
			icon: Users,
			color: "purple",
		},
		{
			title: "Producten",
			value: "456",
			change: "-2.1%",
			trend: "down",
			icon: Package,
			color: "orange",
		},
	]

	const recentOrders = [
		{ id: "ZR-001234", customer: "Jan de Vries", amount: "€24.99", status: "Verzonden", time: "2 min geleden" },
		{ id: "ZR-001235", customer: "Maria Janssen", amount: "€15.49", status: "Verwerkt", time: "5 min geleden" },
		{ id: "ZR-001236", customer: "Piet van Dam", amount: "€67.89", status: "Bevestigd", time: "12 min geleden" },
		{ id: "ZR-001237", customer: "Lisa de Wit", amount: "€32.15", status: "Geleverd", time: "18 min geleden" },
	]

	const lowStockProducts = [
		{ name: "Paracetamol 500mg", stock: 5, threshold: 20, brand: "Panadol" },
		{ name: "Ibuprofen 400mg", stock: 8, threshold: 15, brand: "Advil" },
		{ name: "Vitamine D3", stock: 12, threshold: 25, brand: "Solgar" },
	]

	return (
		<div className="space-y-6">
			{/* Stats Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{stats.map((stat, index) => (
					<div key={index} className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-600">{stat.title}</p>
								<p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
							</div>
							<div className={`p-3 rounded-full bg-${stat.color}-100`}>
								<stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
							</div>
						</div>
						<div className="flex items-center mt-4">
							{stat.trend === "up" ? (
								<TrendingUp className="w-4 h-4 text-green-500 mr-1" />
							) : (
								<TrendingDown className="w-4 h-4 text-red-500 mr-1" />
							)}
							<span className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
								{stat.change}
							</span>
							<span className="text-sm text-gray-500 ml-1">vs vorige maand</span>
						</div>
					</div>
				))}
			</div>

			<div className="grid lg:grid-cols-2 gap-6">
				{/* Recent Orders */}
				<div className="bg-white rounded-lg shadow-sm border border-gray-200">
					<div className="p-6 border-b border-gray-200">
						<h3 className="text-lg font-semibold text-gray-900">Recente Bestellingen</h3>
					</div>
					<div className="p-6">
						<div className="space-y-4">
							{recentOrders.map((order) => (
								<div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
									<div>
										<p className="font-medium text-gray-900">#{order.id}</p>
										<p className="text-sm text-gray-600">{order.customer}</p>
										<p className="text-xs text-gray-500">{order.time}</p>
									</div>
									<div className="text-right">
										<p className="font-semibold text-gray-900">{order.amount}</p>
										<span
											className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${order.status === "Geleverd"
												? "bg-green-100 text-green-800"
												: order.status === "Verzonden"
													? "bg-blue-100 text-blue-800"
													: order.status === "Verwerkt"
														? "bg-yellow-100 text-yellow-800"
														: "bg-gray-100 text-gray-800"
												}`}
										>
											{order.status}
										</span>
									</div>
								</div>
							))}
						</div>
						<button className="w-full mt-4 text-green-600 hover:text-green-700 font-medium">
							Alle bestellingen bekijken →
						</button>
					</div>
				</div>

				{/* Low Stock Alert */}
				<div className="bg-white rounded-lg shadow-sm border border-gray-200">
					<div className="p-6 border-b border-gray-200">
						<h3 className="text-lg font-semibold text-gray-900">Lage Voorraad</h3>
					</div>
					<div className="p-6">
						<div className="space-y-4">
							{lowStockProducts.map((product, index) => (
								<div
									key={index}
									className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
								>
									<div>
										<p className="font-medium text-gray-900">{product.name}</p>
									</div>
									<div className="text-right">
										<p className="text-sm font-semibold text-red-600">
											{product.stock} / {product.threshold}
										</p>
										<p className="text-xs text-gray-500">Op voorraad</p>
									</div>
								</div>
							))}
						</div>
						<button className="w-full mt-4 text-green-600 hover:text-green-700 font-medium">Voorraad beheren →</button>
					</div>
				</div>
			</div>

			{/* Quick Actions */}
			<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
				<h3 className="text-lg font-semibold text-gray-900 mb-4">Snelle Acties</h3>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
						<Package className="w-6 h-6 text-green-600 mx-auto mb-2" />
						<p className="text-sm font-medium text-green-700">Product Toevoegen</p>
					</button>
					<button className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
						<ShoppingCart className="w-6 h-6 text-blue-600 mx-auto mb-2" />
						<p className="text-sm font-medium text-blue-700">Bestelling Verwerken</p>
					</button>
					<button className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
						<Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
						<p className="text-sm font-medium text-purple-700">Klant Toevoegen</p>
					</button>
					<button className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
						<TrendingUp className="w-6 h-6 text-orange-600 mx-auto mb-2" />
						<p className="text-sm font-medium text-orange-700">Rapport Genereren</p>
					</button>
				</div>
			</div>
		</div>
	)
}
