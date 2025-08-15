"use client"

import { useEffect, useState } from "react"
import { Package, User, Phone, Mail, Key, Truck, MapPin, Calendar, Clock, Check } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import axiosInstance from "@/utils/axiosInstance";
import Link from "next/link";

export default function PharmacyDashboard() {
	const { user } = useAuth();
	const token = typeof window !== "undefined" ? localStorage.getItem("zondar-recept-auth-token") : null
	if (!token) {
		return (
			<div className="flex items-center justify-center h-screen bg-white">
				<div className="text-center">
					<h1 className="text-2xl font-bold mb-4 text-gray-900">Toegang Geweigerd</h1>
					<p className="text-gray-600 mb-6">U moet ingelogd zijn om deze pagina te bekijken.</p>
					<a href="/account" className="text-blue-600 hover:underline">
						Inloggen
					</a>
				</div>
			</div>
		)
	}
	const [activeTab, setActiveTab] = useState("orders")
	const [orders, setOrders] = useState([])
	const [loading, setLoading] = useState(false)

	const sidebarItems = [
		{ id: "orders", label: "Mijn Bestellingen", icon: Package },
		{ id: "tracking", label: "Order Tracking", icon: Truck },
		{ id: "profile", label: "Mijn Profiel", icon: User },
		{ id: "logout", label: "Uitloggen", icon: Key },
	]

	useEffect(() => {
		const fetchOrders = async () => {
			try {
				setLoading(true);
				const response = await axiosInstance.get(
					`/zonderrecepts/get-orders-customer/customer/${user?.email}`
				);
				setOrders(response?.data?.data || []);
				console.log(response?.data?.data);
			} catch (error) {
				console.error('Error fetching orders:', error);
			} finally {
				setLoading(false);
			}
		};

		if (user?.email) fetchOrders();
	}, [user]);

	const renderOrders = () => (
		<div>
			<h2 className="text-2xl font-bold text-gray-900 mb-6">Mijn Bestellingen</h2>
			<div className="space-y-4">
				{orders.map((order) => {
					const createdDate = order?.createdAt
						? new Date(order.createdAt).toLocaleDateString("nl-NL", {
							year: "numeric",
							month: "long",
							day: "numeric",
							hour: "2-digit",
							minute: "2-digit"
						})
						: "";
					return (
						<div key={order._id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">
							<div className="flex justify-between items-start mb-4">
								<div>
									<h3 className="font-semibold text-gray-900 mb-1">Bestelling {order?.orderNumber}</h3>
									<p className="text-gray-600 text-sm">Geplaatst op {createdDate}</p>
								</div>
								<span
									className={`px-3 py-1 rounded-full text-sm font-medium ${order?.orderStatus === "Verzonden"
										? "bg-blue-50 text-blue-700 border border-blue-200"
										: order?.orderStatus === "Geleverd"
											? "bg-green-50 text-green-700 border border-green-200"
											: "bg-yellow-50 text-yellow-700 border border-yellow-200"
										}`}
								>
									{order.orderStatus}
								</span>
							</div>

							<div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
								<div>
									<span className="text-gray-500">Totaal:</span>
									<p className="font-semibold text-gray-900">€{order?.totalAmount}</p>
								</div>
								<div>
									<span className="text-gray-500">Items:</span>
									<p className="font-semibold text-gray-900">{order?.items?.length}</p>
								</div>
								<div>
									<span className="text-gray-500">Status:</span>
									<p className="font-semibold text-gray-900">{order?.orderStatus}</p>
								</div>
								<Link
									href={`/dashboard/order/${order?._id}`}
									className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors text-center"
								>
									Bekijk Details
								</Link>
							</div>
						</div>
					)
				})}

				{
					orders.length === 0 && (
						<div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
							<Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
							<p className="text-gray-600">U heeft nog geen bestellingen geplaatst.</p>
							<Link
								href="/medicijnen"
								className="inline-block mt-4 bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
							>
								Shop Nu
							</Link>
						</div>
					)
				}
			</div>
		</div>
	)

	const renderTracking = () => (
		<div>
			<h2 className="text-2xl font-bold text-gray-900 mb-6">Order Tracking</h2>
			<div className="space-y-6">
				{orders.map((order) => {
					const createdDate = order?.createdAt
						? new Date(order.createdAt).toLocaleDateString("nl-NL", {
							year: "numeric",
							month: "long",
							day: "numeric"
						})
						: "";

					const getTrackingSteps = (status) => {
						const steps = [
							{ title: "Bestelling Ontvangen", status: "completed", time: "Binnen 1 uur" },
							{ title: "Betaling Bevestigd", status: status !== "pending" ? "completed" : "pending", time: "Binnen 2 uur" },
							{ title: "Verzending", status: status === "Verzonden" || status === "Geleverd" ? "completed" : "pending", time: "24-48 uur" },
							{ title: "Levering", status: status === "Geleverd" ? "completed" : "pending", time: "1-2 werkdagen" }
						];
						return steps;
					};

					const trackingSteps = getTrackingSteps(order?.orderStatus);

					return (
						<div key={order._id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
							<div className="flex justify-between items-start mb-6">
								<div>
									<h3 className="font-semibold text-gray-900 mb-1">Bestelling {order?.orderNumber}</h3>
									<p className="text-gray-600 text-sm">Geplaatst op {createdDate}</p>
								</div>
								<span
									className={`px-3 py-1 rounded-full text-sm font-medium ${order?.orderStatus === "Verzonden"
										? "bg-blue-50 text-blue-700 border border-blue-200"
										: order?.orderStatus === "Geleverd"
											? "bg-green-50 text-green-700 border border-green-200"
											: "bg-yellow-50 text-yellow-700 border border-yellow-200"
										}`}
								>
									{order.orderStatus}
								</span>
							</div>

							<div className="space-y-4">
								{trackingSteps.map((step, index) => (
									<div key={index} className="flex items-center space-x-4">
										<div className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center ${step.status === "completed"
											? "text-green-600 bg-green-50 border-green-200"
											: "text-gray-400 bg-gray-50 border-gray-200"
											}`}>
											{step.status === "completed" ? (
												<Check className="w-4 h-4" />
											) : (
												<Clock className="w-4 h-4" />
											)}
										</div>
										<div className="flex-1">
											<h4 className="text-sm font-medium text-gray-900">{step.title}</h4>
											<p className="text-xs text-gray-500">{step.time}</p>
										</div>
									</div>
								))}
							</div>

							<div className="mt-6 pt-4 border-t border-gray-200">
								<div className="flex items-center justify-between text-sm">
									<span className="text-gray-500">Totaal bedrag:</span>
									<span className="font-semibold text-gray-900">€{order?.totalAmount}</span>
								</div>
								<div className="flex items-center justify-between text-sm mt-2">
									<span className="text-gray-500">Verzendmethode:</span>
									<span className="text-gray-900">PostNL</span>
								</div>
							</div>
						</div>
					)
				})}

				{orders.length === 0 && (
					<div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
						<Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
						<p className="text-gray-600">Geen bestellingen om te tracken.</p>
					</div>
				)}
			</div>
		</div>
	)

	const renderProfile = () => (
		<div>
			<h2 className="text-2xl font-bold text-gray-900 mb-6">Mijn Profiel</h2>
			<div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
				<div className="grid md:grid-cols-2 gap-6">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Voornaam</label>
						<input type="text" value="Jan" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-400" />
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Achternaam</label>
						<input type="text" value="de Vries" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-400" />
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
						<input type="email" value="jan@example.com" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-400" />
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Telefoon</label>
						<input type="tel" value="+31 6 12345678" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-400" />
					</div>
					<div className="md:col-span-2">
						<label className="block text-sm font-medium text-gray-700 mb-2">Adres</label>
						<input
							type="text"
							value="Hoofdstraat 123, 1012 AB Amsterdam"
							className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-400"
						/>
					</div>
				</div>

				<button className="mt-6 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
					Profiel Bijwerken
				</button>
			</div>
		</div>
	)

	const renderContent = () => {
		switch (activeTab) {
			case "orders":
				return renderOrders()
			case "tracking":
				return renderTracking()
			case "profile":
				return renderProfile()
			default:
				return renderOrders()
		}
	}

	return (
		<section className="py-20 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex flex-col lg:flex-row gap-8">
					{/* Sidebar */}
					<div className="lg:w-64 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
						<div className="mb-8">
							<h2 className="text-xl font-bold text-gray-900 mb-2">Mijn Account</h2>
							<p className="text-sm text-gray-600">Welkom terug, Beste</p>
						</div>

						<nav className="space-y-2">
							{sidebarItems.map((item) => (
								<button
									key={item.id}
									onClick={() => {
										if (item.id === "logout") {
											localStorage.removeItem("zondar-recept-auth-token");
											window.location.href = "/account";
										} else {
											setActiveTab(item.id);
										}
									}}
									className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${activeTab === item.id
										? "bg-gray-100 text-gray-900 border border-gray-200"
										: "text-gray-700 hover:bg-gray-50"
										}`}
								>
									<item.icon className="w-5 h-5 mr-3" />
									{item.label}
								</button>
							))}
						</nav>

						{/* Customer Service */}
						<div className="mt-8 pt-8 border-t border-gray-200">
							<h3 className="font-semibold text-gray-900 mb-4">Hulp Nodig?</h3>
							<div className="space-y-3 text-sm">
								<div className="flex items-center text-gray-600">
									<Mail className="w-4 h-4 mr-2" />
									info@zonderrecepts.com
								</div>
							</div>
						</div>
					</div>

					{/* Main Content */}
					<div className="flex-1">{renderContent()}</div>
				</div>
			</div>
		</section>
	)
}
