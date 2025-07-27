"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import {
	ArrowLeft,
	Package,
	Truck,
	CheckCircle,
	Clock,
	MapPin,
	CreditCard,
	Phone,
	Mail,
	Copy,
	Check,
	User,
	Tag,
} from "lucide-react"
import { toast } from "sonner"
import { useAuth } from "@/context/AuthContext"
import axiosInstance from "@/utils/axiosInstance"

export default function OrderDetailsPage() {
	const params = useParams()
	const router = useRouter()
	const { user } = useAuth()
	const [order, setOrder] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState("")
	const [copied, setCopied] = useState(false)

	useEffect(() => {
		if (params.id) {
			fetchOrderDetails()
		}
	}, [params.id])

	const fetchOrderDetails = async () => {
		try {
			setLoading(true)
			const response = await axiosInstance.get(`/zonderrecepts/orders/${params.id}`)
			if (response.data.success || response.data.status) {
				setOrder(response.data.data)
			} else {
				setError("Bestelling niet gevonden")
			}
		} catch (error) {
			console.error("Error fetching order details:", error)
			setError("Er is een fout opgetreden bij het laden van de bestelling")
		} finally {
			setLoading(false)
		}
	}

	const getStatusInfo = (status) => {
		const statusLower = status?.toLowerCase() || "processing"
		switch (statusLower) {
			case "pending":
				return {
					icon: <Clock className="w-5 h-5" />,
					color: "bg-yellow-100 text-yellow-800 border-yellow-200",
					text: "In behandeling",
				}
			case "processing":
				return {
					icon: <Package className="w-5 h-5" />,
					color: "bg-blue-100 text-blue-800 border-blue-200",
					text: "Wordt verwerkt",
				}
			case "shipped":
				return {
					icon: <Truck className="w-5 h-5" />,
					color: "bg-purple-100 text-purple-800 border-purple-200",
					text: "Verzonden",
				}
			case "delivered":
				return {
					icon: <CheckCircle className="w-5 h-5" />,
					color: "bg-green-100 text-green-800 border-green-200",
					text: "Geleverd",
				}
			default:
				return {
					icon: <Package className="w-5 h-5" />,
					color: "bg-blue-100 text-blue-800 border-blue-200",
					text: status || "Wordt verwerkt",
				}
		}
	}

	const getPaymentStatusInfo = (status) => {
		const statusLower = status?.toLowerCase() || "pending"
		switch (statusLower) {
			case "paid":
				return { color: "text-green-600", text: "Betaald" }
			case "failed":
				return { color: "text-red-600", text: "Mislukt" }
			case "pending":
				return { color: "text-yellow-600", text: "In behandeling" }
			default:
				return { color: "text-gray-600", text: status || "Onbekend" }
		}
	}

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString("nl-NL", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		})
	}

	const copyToClipboard = (text) => {
		navigator.clipboard.writeText(text)
		setCopied(true)
		toast.success("Gekopieerd naar klembord!")
		setTimeout(() => setCopied(false), 2000)
	}

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 py-8">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto">
						<div className="animate-pulse">
							<div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
							<div className="bg-white rounded-lg p-6 mb-6">
								<div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
								<div className="space-y-3">
									<div className="h-4 bg-gray-200 rounded w-full"></div>
									<div className="h-4 bg-gray-200 rounded w-3/4"></div>
									<div className="h-4 bg-gray-200 rounded w-1/2"></div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		)
	}

	if (error || !order) {
		return (
			<div className="min-h-screen bg-gray-50 py-8">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto">
						<button
							onClick={() => router.back()}
							className="flex items-center text-green-600 hover:text-green-700 mb-8"
						>
							<ArrowLeft className="w-4 h-4 mr-2" />
							Terug
						</button>
						<div className="bg-white rounded-lg p-12 text-center">
							<Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
							<h2 className="text-xl font-semibold text-gray-900 mb-2">Bestelling niet gevonden</h2>
							<p className="text-gray-600 mb-6">{error}</p>
							<button
								onClick={() => router.push("/orders")}
								className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
							>
								Naar mijn bestellingen
							</button>
						</div>
					</div>
				</div>
			</div>
		)
	}

	const statusInfo = getStatusInfo(order.orderStatus)
	const paymentStatusInfo = getPaymentStatusInfo(order.paymentStatus)

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="container mx-auto px-4">
				<div className="max-w-4xl mx-auto">
					{/* Back Button */}
					<button
						onClick={() => router.back()}
						className="flex items-center text-green-600 hover:text-green-700 mb-8 transition-colors"
					>
						<ArrowLeft className="w-4 h-4 mr-2" />
						Terug naar bestellingen
					</button>

					{/* Order Header */}
					<div className="bg-white rounded-lg shadow-sm p-6 mb-6">
						<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
							<div>
								<h1 className="text-2xl font-bold text-gray-900 mb-2">Bestelling #{order.orderNumber}</h1>
								<p className="text-gray-600">Geplaatst op {formatDate(order.createdAt)}</p>
							</div>
							<div className="mt-4 md:mt-0">
								<div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${statusInfo.color}`}>
									{statusInfo.icon}
									<span className="font-medium">{statusInfo.text}</span>
								</div>
							</div>
						</div>

						{/* Order ID Copy */}
						<div className="flex items-center gap-2 text-sm text-gray-600">
							<span>Bestelling ID:</span>
							<code className="bg-gray-100 px-2 py-1 rounded text-xs">{order.orderNumber}</code>
							<button
								onClick={() => copyToClipboard(order.orderNumber)}
								className="text-green-600 hover:text-green-700 transition-colors"
							>
								{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
							</button>
						</div>

						{/* Guest Order Info */}
						{order.isGuestOrder && (
							<div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
								<div className="flex items-center gap-2 text-blue-800">
									<User className="w-4 h-4" />
									<span className="text-sm font-medium">Gastbestelling</span>
								</div>
							</div>
						)}
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
						{/* Order Items */}
						<div className="lg:col-span-2">
							<div className="bg-white rounded-lg shadow-sm p-6">
								<h2 className="text-lg font-semibold text-gray-900 mb-4">Bestelde producten</h2>
								<div className="space-y-4">
									{order.items?.map((item, index) => (
										<div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
											<div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
												{item.imageUrl ? (
													<img
														src={item.imageUrl || "/placeholder.svg"}
														alt={item.name}
														className="w-full h-full object-cover"
													/>
												) : (
													<Package className="w-8 h-8 text-gray-400" />
												)}
											</div>
											<div className="flex-1">
												<h3 className="font-medium text-gray-900">{item.name}</h3>
												<p className="text-sm text-gray-600">Hoeveelheid: {item.quantity}</p>
												<div className="flex items-center gap-2 text-sm">
													<span className="text-gray-600">Prijs per stuk:</span>
													{item.originalPrice && item.price < item.originalPrice ? (
														<div className="flex items-center gap-2">
															<span className="line-through text-gray-400">€{item.originalPrice?.toFixed(2)}</span>
															<span className="text-green-600 font-medium">€{item.price?.toFixed(2)}</span>
														</div>
													) : (
														<span className="text-gray-900">€{item.price?.toFixed(2)}</span>
													)}
													{item.priceTier && item.priceTier > 1 && (
														<span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
															{item.priceTier}+ stuks korting
														</span>
													)}
												</div>
											</div>
											<div className="text-right">
												<p className="font-semibold text-gray-900">
													€{(item.totalPrice || ((item.discountPrice || item.price) * item.quantity)).toFixed(2)}
												</p>
											</div>
										</div>
									))}
								</div>

								{/* Order Summary */}
								<div className="mt-6 pt-6 border-t border-gray-200">
									<div className="space-y-2">
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Subtotaal:</span>
											<span className="text-gray-900">€{order.subtotal?.toFixed(2)}</span>
										</div>
										<div className="flex justify-between text-sm">
											<span className="text-gray-600">Verzendkosten:</span>
											<span className="text-gray-900">€{order.shipping?.toFixed(2)}</span>
										</div>

										{/* Discount Information */}
										{(order.discountAmount > 0 || order.discountPrice > 0) && (
											<div className="bg-green-50 border border-green-200 rounded-lg p-3 my-3">
												<div className="flex items-center gap-2 mb-2">
													<Tag className="w-4 h-4 text-green-600" />
													<span className="text-sm font-medium text-green-800">Korting toegepast</span>
												</div>
												{order.discountCode && (
													<div className="flex justify-between text-sm mb-1">
														<span className="text-green-700">Code:</span>
														<span className="text-green-800 font-medium">{order.discountCode}</span>
													</div>
												)}
												{order.discountType === "percentage" && order.discountPercentage > 0 && (
													<div className="flex justify-between text-sm mb-1">
														<span className="text-green-700">Percentage:</span>
														<span className="text-green-800">{order.discountPercentage}%</span>
													</div>
												)}
												<div className="flex justify-between text-sm">
													<span className="text-green-700">Korting:</span>
													<span className="text-green-800 font-medium">-€{(order.discountAmount || 0).toFixed(2)}</span>
												</div>
											</div>
										)}

										<div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
											<span className="text-gray-900">Totaal:</span>
											<span className="text-gray-900">€{order.totalAmount?.toFixed(2)}</span>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Order Info Sidebar */}
						<div className="space-y-6">
							{/* Customer Information */}
							<div className="bg-white rounded-lg shadow-sm p-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
									<User className="w-5 h-5" />
									Klantgegevens
								</h3>
								<div className="text-sm text-gray-600 space-y-2">
									<div className="flex justify-between">
										<span>Naam:</span>
										<span className="font-medium text-gray-900">
											{order.user?.name || `${order.firstName} ${order.lastName}`}
										</span>
									</div>
									<div className="flex justify-between">
										<span>Email:</span>
										<span className="font-medium text-gray-900">{order.email}</span>
									</div>
									<div className="flex justify-between">
										<span>Telefoon:</span>
										<span className="font-medium text-gray-900">{order.phone}</span>
									</div>
									<div className="flex justify-between">
										<span>Type:</span>
										<span className="font-medium text-gray-900">{order.isGuestOrder ? "Gast" : "Geregistreerd"}</span>
									</div>
								</div>
							</div>

							{/* Shipping Address */}
							<div className="bg-white rounded-lg shadow-sm p-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
									<MapPin className="w-5 h-5" />
									Verzendadres
								</h3>
								<div className="text-sm text-gray-600 space-y-1">
									<p className="font-medium text-gray-900">
										{order.firstName} {order.lastName}
									</p>
									<p>{order.address}</p>
									<p>
										{order.streetNumber} {order.houseNumber}
									</p>
									<p>
										{order.postalCode} {order.city}
									</p>
									<p className="capitalize">{order.country}</p>
									<p className="flex items-center gap-1 mt-2">
										<Phone className="w-4 h-4" />
										{order.phone}
									</p>
									<p className="flex items-center gap-1">
										<Mail className="w-4 h-4" />
										{order.email}
									</p>
								</div>
							</div>

							{/* Payment Info */}
							<div className="bg-white rounded-lg shadow-sm p-6">
								<h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
									<CreditCard className="w-5 h-5" />
									Betaling
								</h3>
								<div className="text-sm text-gray-600 space-y-2">
									<div className="flex justify-between">
										<span>Methode:</span>
										<span className="font-medium text-gray-900 capitalize">
											{order.paymentMethod || "Niet opgegeven"}
										</span>
									</div>
									<div className="flex justify-between">
										<span>Status:</span>
										<span className={`font-medium ${paymentStatusInfo.color}`}>{paymentStatusInfo.text}</span>
									</div>
								</div>
							</div>

							{/* Order Notes */}
							{order.notes && (
								<div className="bg-white rounded-lg shadow-sm p-6">
									<h3 className="text-lg font-semibold text-gray-900 mb-4">Opmerkingen</h3>
									<p className="text-sm text-gray-600">{order.notes}</p>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
