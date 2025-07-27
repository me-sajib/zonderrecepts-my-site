"use client"

import { useState, useEffect } from "react"
import { Check, Package, Truck, Mail, Phone, Download, Calendar, MapPin } from "lucide-react"

export default function OrderConfirmation() {
	const [orderData] = useState({
		orderNumber: "ZR-2024-001234",
		orderDate: "15 januari 2024",
		estimatedDelivery: "17-18 januari 2024",
		trackingNumber: "NL1234567890123",
		status: "Bevestigd",
		customer: {
			name: "Jan de Vries",
			email: "jan.devries@email.com",
			phone: "+31 6 12345678",
		},
		shippingAddress: {
			name: "Jan de Vries",
			street: "Hoofdstraat 123",
			city: "1012 AB Amsterdam",
			country: "Nederland",
		},
		paymentMethod: "iDEAL",
		items: [
			{
				id: 1,
				name: "Paracetamol 500mg",
				brand: "Panadol",
				price: 4.99,
				quantity: 2,
				image: "/placeholder.svg?height=80&width=80&text=Paracetamol",
			},
			{
				id: 2,
				name: "Multivitamine A-Z",
				brand: "Vitakruid",
				price: 12.99,
				quantity: 1,
				image: "/placeholder.svg?height=80&width=80&text=Multivitamine",
			},
		],
		pricing: {
			subtotal: 22.97,
			shipping: 0,
			total: 22.97,
		},
	})

	const [showConfetti, setShowConfetti] = useState(true)

	useEffect(() => {
		// Hide confetti after 3 seconds
		const timer = setTimeout(() => setShowConfetti(false), 3000)
		return () => clearTimeout(timer)
	}, [])

	const downloadInvoice = () => {
		alert("Factuur wordt gedownload...")
	}

	const trackOrder = () => {
		alert(`Volg uw bestelling met code: ${orderData.trackingNumber}`)
	}

	return (
		<section className="py-12 bg-gradient-to-br from-green-50 to-blue-50 min-h-screen relative overflow-hidden">
			{/* Confetti Effect */}
			{showConfetti && (
				<div className="absolute inset-0 pointer-events-none">
					{[...Array(50)].map((_, i) => (
						<div
							key={i}
							className="absolute animate-bounce"
							style={{
								left: `${Math.random() * 100}%`,
								top: `${Math.random() * 100}%`,
								animationDelay: `${Math.random() * 2}s`,
								animationDuration: `${2 + Math.random() * 2}s`,
							}}
						>
							<div className="w-2 h-2 bg-green-500 rounded-full opacity-70"></div>
						</div>
					))}
				</div>
			)}

			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				{/* Success Header */}
				<div className="text-center mb-12">
					<div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
						<Check className="w-10 h-10 text-white" />
					</div>
					<h1 className="text-4xl font-bold text-gray-900 mb-4">Bestelling Bevestigd!</h1>
					<p className="text-xl text-gray-600 mb-2">Bedankt voor uw bestelling bij ZonderRecepts</p>
					<p className="text-lg text-gray-500">Bestelnummer: #{orderData.orderNumber}</p>
				</div>

				{/* Order Status Timeline */}
				<div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
					<h2 className="text-2xl font-bold text-gray-900 mb-6">Bestelling Status</h2>
					<div className="flex items-center justify-between">
						<div className="flex flex-col items-center">
							<div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
								<Check className="w-6 h-6 text-white" />
							</div>
							<span className="text-sm font-medium text-green-600">Bevestigd</span>
							<span className="text-xs text-gray-500">{orderData.orderDate}</span>
						</div>
						<div className="flex-1 h-0.5 bg-gray-200 mx-4">
							<div className="h-full bg-green-500 w-1/3"></div>
						</div>
						<div className="flex flex-col items-center">
							<div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
								<Package className="w-6 h-6 text-gray-400" />
							</div>
							<span className="text-sm font-medium text-gray-400">Ingepakt</span>
							<span className="text-xs text-gray-500">Binnenkort</span>
						</div>
						<div className="flex-1 h-0.5 bg-gray-200 mx-4"></div>
						<div className="flex flex-col items-center">
							<div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
								<Truck className="w-6 h-6 text-gray-400" />
							</div>
							<span className="text-sm font-medium text-gray-400">Verzonden</span>
							<span className="text-xs text-gray-500">1-2 dagen</span>
						</div>
						<div className="flex-1 h-0.5 bg-gray-200 mx-4"></div>
						<div className="flex flex-col items-center">
							<div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2">
								<Check className="w-6 h-6 text-gray-400" />
							</div>
							<span className="text-sm font-medium text-gray-400">Geleverd</span>
							<span className="text-xs text-gray-500">{orderData.estimatedDelivery}</span>
						</div>
					</div>
				</div>

				<div className="grid lg:grid-cols-3 gap-8">
					{/* Order Details */}
					<div className="lg:col-span-2 space-y-8">
						{/* Order Items */}
						<div className="bg-white rounded-2xl shadow-lg p-8">
							<h3 className="text-xl font-bold text-gray-900 mb-6">Bestelde Producten</h3>
							<div className="space-y-4">
								{orderData.items.map((item) => (
									<div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
										<img
											src={item.image || "/placeholder.svg"}
											alt={item.name}
											className="w-16 h-16 object-cover rounded-lg"
										/>
										<div className="flex-1">
											<h4 className="font-semibold text-gray-900">{item.name}</h4>
											<p className="text-sm text-gray-500">Aantal: {item.quantity}</p>
										</div>
										<span className="font-bold text-gray-900">€{(item.totalPrice || (item.price * item.quantity)).toFixed(2)}</span>
									</div>
								))}
							</div>

							{/* Order Total */}
							<div className="border-t border-gray-200 mt-6 pt-6">
								<div className="space-y-2">
									<div className="flex justify-between">
										<span className="text-gray-600">Subtotaal</span>
										<span className="font-semibold">€{orderData.pricing.subtotal.toFixed(2)}</span>
									</div>
									<div className="flex justify-between">
										<span className="text-gray-600">Verzendkosten</span>
										<span className="font-semibold text-green-600">
											{orderData.pricing.shipping === 0 ? "Gratis" : `€${orderData.pricing.shipping.toFixed(2)}`}
										</span>
									</div>
									<div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
										<span>Totaal</span>
										<span>€{orderData.pricing.total.toFixed(2)}</span>
									</div>
								</div>
							</div>
						</div>

						{/* Shipping & Payment Info */}
						<div className="grid md:grid-cols-2 gap-6">
							<div className="bg-white rounded-2xl shadow-lg p-6">
								<h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
									<MapPin className="w-5 h-5 mr-2 text-green-600" />
									Verzendadres
								</h3>
								<div className="text-gray-700">
									<p className="font-medium">{orderData.shippingAddress.name}</p>
									<p>{orderData.shippingAddress.street}</p>
									<p>{orderData.shippingAddress.city}</p>
									<p>{orderData.shippingAddress.country}</p>
								</div>
							</div>

							<div className="bg-white rounded-2xl shadow-lg p-6">
								<h3 className="text-lg font-bold text-gray-900 mb-4">Betaalgegevens</h3>
								<div className="text-gray-700">
									<p className="font-medium">Betaalmethode: {orderData.paymentMethod}</p>
									<p className="text-sm text-green-600 mt-2">✓ Betaling succesvol verwerkt</p>
								</div>
							</div>
						</div>
					</div>

					{/* Action Sidebar */}
					<div className="lg:col-span-1">
						<div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
							<h3 className="text-lg font-bold text-gray-900 mb-6">Wat nu?</h3>

							<div className="space-y-4">
								<button
									onClick={trackOrder}
									className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
								>
									<Package className="w-5 h-5 mr-2" />
									Volg Bestelling
								</button>

								<button
									onClick={downloadInvoice}
									className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
								>
									<Download className="w-5 h-5 mr-2" />
									Download Factuur
								</button>

								<button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
									Verder Winkelen
								</button>
							</div>

							{/* Delivery Info */}
							<div className="mt-8 p-4 bg-blue-50 rounded-lg">
								<h4 className="font-semibold text-blue-900 mb-2 flex items-center">
									<Calendar className="w-4 h-4 mr-2" />
									Verwachte Levering
								</h4>
								<p className="text-blue-800 text-sm">{orderData.estimatedDelivery}</p>
								<p className="text-blue-600 text-xs mt-1">Tracking: {orderData.trackingNumber}</p>
							</div>

							{/* Contact Info */}
							<div className="mt-6 p-4 bg-gray-50 rounded-lg">
								<h4 className="font-semibold text-gray-900 mb-3">Hulp Nodig?</h4>
								<div className="space-y-2 text-sm">
									<div className="flex items-center text-gray-600">
										<Phone className="w-4 h-4 mr-2" />
										020-123-4567
									</div>
									<div className="flex items-center text-gray-600">
										<Mail className="w-4 h-4 mr-2" />
										help@zonderrecepts.com
									</div>
								</div>
							</div>

							{/* Email Confirmation */}
							<div className="mt-6 p-4 bg-green-50 rounded-lg">
								<h4 className="font-semibold text-green-900 mb-2">Bevestiging Verzonden</h4>
								<p className="text-green-800 text-sm">
									Een bevestigingsmail is verzonden naar {orderData.customer.email}
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Thank You Message */}
				<div className="mt-12 text-center bg-white rounded-2xl shadow-lg p-8">
					<h2 className="text-2xl font-bold text-gray-900 mb-4">Hartelijk Dank!</h2>
					<p className="text-gray-600 mb-6">
						Wij waarderen uw vertrouwen in ZonderRecepts. Uw bestelling wordt met zorg behandeld en zo snel mogelijk
						verzonden.
					</p>
					<div className="flex justify-center space-x-4">
						<button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
							Beoordeel Ons
						</button>
						<button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
							Deel met Vrienden
						</button>
					</div>
				</div>
			</div>
		</section>
	)
}
