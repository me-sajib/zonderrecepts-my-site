"use client"

import AdminHeader from "@/components/admin/admin-header"
import AdminSidebar from "@/components/admin/admin-sidebar"
import DashboardOverview from "@/components/admin/dashboard-overview"
import OrderManagement from "@/components/admin/order-management"
import CustomerManagement from "@/components/admin/customer-management"
import { jwtDecode } from "jwt-decode"
import { useEffect, useState } from "react"


export default function AdminDashboard() {
	const [activeRoute, setActiveRoute] = useState("orders")
	const [sidebarOpen, setSidebarOpen] = useState(false)
	const token = typeof window !== "undefined" && localStorage.getItem('zondar-recept-auth-token');
	const [userRole, setUserRole] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	if (!token) {
		typeof window !== 'undefined' && window.location.replace('/');
		return
	}

	useEffect(() => {
		const decoded = jwtDecode(token);
		const { role } = decoded.payload;
		setUserRole(role);
		if (role === 'admin') {
			console.log("ok")
		} else {
			localStorage.removeItem('zondar-recept-auth-token');
			typeof window !== 'undefined' && window.location.replace('/');
		}
		setIsLoading(false);
	}, [token]);


	const renderContent = () => {
		switch (activeRoute) {
			case "dashboard":
				return <DashboardOverview />
			case "orders":
				return <OrderManagement />
			case "customers":
				return <CustomerManagement />
			case "analytics":
				return <div className="p-8 text-center text-gray-500">Analytics komt binnenkort</div>
			case "reviews":
				return <div className="p-8 text-center text-gray-500">Review beheer komt binnenkort</div>
			case "shipping":
				return <div className="p-8 text-center text-gray-500">Verzending beheer komt binnenkort</div>
			case "reports":
				return <div className="p-8 text-center text-gray-500">Rapporten komen binnenkort</div>
			case "settings":
				return <div className="p-8 text-center text-gray-500">Instellingen komen binnenkort</div>
			default:
				return <DashboardOverview />
		}
	}

	return (
		<div className="min-h-screen bg-gray-50 flex">

			{/* Sidebar */}
			<AdminSidebar activeRoute={activeRoute} onRouteChange={setActiveRoute} isOpen={sidebarOpen} />

			{/* Overlay for mobile */}
			{sidebarOpen && (
				<div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
			)}

			{/* Main Content */}
			<div className="flex-1 flex flex-col min-w-0">
				<AdminHeader onMenuToggle={() => setSidebarOpen(!sidebarOpen)} isMenuOpen={sidebarOpen} />

				<main className="flex-1 p-6">{renderContent()}</main>
			</div>
		</div>
	)
}
