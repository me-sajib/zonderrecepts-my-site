"use client"

import { LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Settings, FileText, Truck, Star } from "lucide-react"

export default function AdminSidebar({ activeRoute, onRouteChange, isOpen }) {
	const menuItems = [
		// { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
		{ id: "orders", label: "Bestellingen", icon: ShoppingCart },
		{ id: "customers", label: "Klanten", icon: Users },
		// { id: "analytics", label: "Analytics", icon: BarChart3 },
		// { id: "reviews", label: "Reviews", icon: Star },
		// { id: "shipping", label: "Verzending", icon: Truck },
		// { id: "reports", label: "Rapporten", icon: FileText },
		// { id: "settings", label: "Instellingen", icon: Settings },
	]

	return (
		<aside
			className={`bg-gray-900 text-white w-64 min-h-screen transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
				} lg:translate-x-0 fixed lg:static z-40`}
		>
			{/* Logo */}
			<div className="p-6 border-b border-gray-800">
				<div className="flex items-center">
					<div className="bg-green-600 text-white p-2 rounded-lg mr-3">
						<div className="w-6 h-6 flex items-center justify-center font-bold">Z</div>
					</div>
					<div>
						<p className="text-sm text-gray-400">Admin Panel</p>
					</div>
				</div>
			</div>

			{/* Navigation */}
			<nav className="p-4">
				<ul className="space-y-2">
					{menuItems.map((item) => (
						<li key={item.id}>
							<button
								onClick={() => onRouteChange(item.id)}
								className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${activeRoute === item.id
									? "bg-green-600 text-white"
									: "text-gray-300 hover:bg-gray-800 hover:text-white"
									}`}
							>
								<item.icon className="w-5 h-5 mr-3" />
								{item.label}
							</button>
						</li>
					))}
				</ul>
			</nav>

		</aside>
	)
}
