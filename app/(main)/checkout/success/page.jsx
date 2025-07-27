"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { CheckCircle, Package, Truck, ArrowRight, Copy, Check } from "lucide-react"
import { toast } from "sonner"
import axiosInstance from "@/utils/axiosInstance"

export default function CheckoutSuccessPage() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const [order, setOrder] = useState(null)
	const [loading, setLoading] = useState(true)
	const [copied, setCopied] = useState(false)

	const orderId = searchParams.get("orderId")
	const paymentMethod = searchParams.get("paymentMethod")
	const reference = searchParams.get("reference")

	useEffect(() => {
		if (orderId) {
			fetchOrderDetails()
		} else {
			setLoading(false)
		}
	}, [orderId])

	const fetchOrderDetails = async () => {
		try {
			const response = await axiosInstance.get(`/orders/${orderId}`)
			if (response.data.success || response.data.status) {
				setOrder(response.data.data)
			}
		} catch (error) {
			console.error("Error fetching order details:", error)
		} finally {
			setLoading(false)
		}
	}

	const copyToClipboard = (text) => {
		navigator.clipboard.writeText(text)
		setCopied(true)
		toast.success("Gekopieerd naar klembord!")
		setTimeout(() => setCopied(false), 2000)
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

	if (loading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
				<div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
					<div className="animate-pulse">
						<div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
						<div className="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
						<div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-6"></div>
						<div className="space-y-3">
							<div className="h-4 bg-gray-200 rounded"></div>
							<div className="h-4 bg-gray-200 rounded w-3/4"></div>
						</div>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
			<div className="max-w-2xl mx-auto">
				{/* Success Card */}
				<div className="bg-white rounded-2xl shadow-xl p-8 text-center mb-8">
					<div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
						<CheckCircle className="w-12 h-12 text-green-600" />
					</div>

					<h1 className="text-3xl font-bold text-gray-900 mb-2">Bestelling Geplaatst!</h1>
					<p className="text-gray-600 mb-8">
						Bedankt voor uw bestelling. We hebben uw bestelling ontvangen en zullen deze zo snel mogelijk verwerken.
					</p>

					{/* Order Info */}
					<div className="bg-gray-50 rounded-xl p-6 mb-8">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
							<div>
								<span className="text-gray-500 block">Bestelnummer:</span>
								<div className="flex items-center justify-center md:justify-start gap-2">
									<span className="font-semibold text-gray-900">
										#{order?.orderNumber || orderId?.slice(-8) || "N/A"}
									</span>
									{orderId && (
										<button
											onClick={() => copyToClipboard(orderId)}
											className="text-green-600 hover:text-green-700 transition-colors"
										>
											{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
										</button>
									)}
								</div>
							</div>
							<div>
								<span className="text-gray-500 block">Datum:</span>
								<span className="font-semibold text-gray-900">
									{order?.createdAt ? formatDate(order.createdAt) : new Date().toLocaleDateString("nl-NL")}
								</span>
							</div>
							<div>
								<span className="text-gray-500 block">Totaalbedrag:</span>
								<span className="font-semibold text-gray-900">
									€{(order?.totalPrice || order?.totalAmount || 0).toFixed(2)}
								</span>
							</div>
							<div>
								<span className="text-gray-500 block">Betaalmethode:</span>
								<span className="font-semibold text-gray-900 capitalize">
									{paymentMethod || order?.paymentMethod || "Niet opgegeven"}
								</span>
							</div>
						</div>

						{reference && (
							<div className="mt-4 pt-4 border-t border-gray-200">
								<span className="text-gray-500 block text-sm">Referentie:</span>
								<div className="flex items-center justify-center gap-2">
									<code className="bg-white px-3 py-1 rounded text-sm font-mono">{reference}</code>
									<button
										onClick={() => copyToClipboard(reference)}
										className="text-green-600 hover:text-green-700 transition-colors"
									>
										<Copy className="w-4 h-4" />
									</button>
								</div>
							</div>
						)}
					</div>

					{/* Action Buttons */}
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						{orderId && (
							<button
								onClick={() => router.push(`/orders/${orderId}`)}
								className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
							>
								<Package className="w-5 h-5" />
								Bekijk Bestelling
								<ArrowRight className="w-5 h-5" />
							</button>
						)}
						<button
							onClick={() => router.push("/products")}
							className="bg-white text-green-600 border-2 border-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
						>
							Verder Winkelen
						</button>
					</div>
				</div>

				{/* What's Next */}
				<div className="bg-white rounded-2xl shadow-xl p-8">
					<h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Wat gebeurt er nu?</h2>

					<div className="space-y-6">
						<div className="flex items-start gap-4">
							<div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
								<Package className="w-5 h-5 text-blue-600" />
							</div>
							<div>
								<h3 className="font-semibold text-gray-900 mb-1">Bestelling wordt verwerkt</h3>
								<p className="text-gray-600 text-sm">
									We controleren uw bestelling en bereiden deze voor verzending voor. Dit duurt meestal 1-2 werkdagen.
								</p>
							</div>
						</div>

						<div className="flex items-start gap-4">
							<div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
								<Truck className="w-5 h-5 text-purple-600" />
							</div>
							<div>
								<h3 className="font-semibold text-gray-900 mb-1">Verzending</h3>
								<p className="text-gray-600 text-sm">
									Zodra uw bestelling is verzonden, ontvangt u een e-mail met trackinginformatie.
								</p>
							</div>
						</div>

						<div className="flex items-start gap-4">
							<div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
								<CheckCircle className="w-5 h-5 text-green-600" />
							</div>
							<div>
								<h3 className="font-semibold text-gray-900 mb-1">Bezorging</h3>
								<p className="text-gray-600 text-sm">
									Uw bestelling wordt binnen 3-5 werkdagen bezorgd op het opgegeven adres.
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Contact Info */}
				<div className="bg-white rounded-2xl shadow-xl p-8 mt-8 text-center">
					<h3 className="text-lg font-semibold text-gray-900 mb-4">Vragen over uw bestelling?</h3>
					<p className="text-gray-600 mb-6">Neem gerust contact met ons op als u vragen heeft over uw bestelling.</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<a href="mailto:support@zonderrecept.com" className="text-green-600 hover:text-green-700 font-medium">
							support@zonderrecept.com
						</a>
						<a href="tel:+31123456789" className="text-green-600 hover:text-green-700 font-medium">
							+31 12 345 6789
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}
