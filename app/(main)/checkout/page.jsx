"use client"
import { useState, useEffect, useLayoutEffect } from "react"
import { useRouter } from "next/navigation"
import {
	CreditCard,
	Truck,
	User,
	Mail,
	Phone,
	MapPin,
	Home,
	Building,
	FileText,
	ChevronRight,
	ChevronLeft,
	Check,
	AlertCircle,
	Shield,
	Award,
	Lock,
	Clock,
	Package,
	ArrowRight,
	AlertTriangle
} from "lucide-react"
import { useCart } from "@/context/cart-context"
import { useAuth } from "@/context/AuthContext"
import axiosInstance from "@/utils/axiosInstance"
import { toast } from "sonner"

export default function Checkout() {
	const router = useRouter()
	const { user } = useAuth()
	const { cart, clearCart, getCartTotals } = useCart()
	const [isGuest, setIsGuest] = useState(!user?.email)
	const [formData, setFormData] = useState({
		firstName: user?.firstName || "",
		lastName: user?.lastName || "",
		email: user?.email || "",
		phone: user?.phone || "",
		street: "",
		house: "",
		address: "",
		city: "",
		postalCode: "",
		country: "netherlands",
		paymentMethod: "banktransfer",
		saveInfo: false,
		notes: "",
	})
	const [discountPrice, setDiscountPrice] = useState(null)
	const [discountAmount, setDiscountAmount] = useState(null)
	const [discountPercentage, setDiscountPercentage] = useState(null)
	const [discountCode, setDiscountCode] = useState(null)
	const [errors, setErrors] = useState({})
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [step, setStep] = useState(1)
	const [walletBalance, setWalletBalance] = useState(0)
	const [loadingWallet, setLoadingWallet] = useState(true)
	const [useWallet, setUseWallet] = useState(false)
	const [savedAddresses, setSavedAddresses] = useState([])
	const [selectedAddressId, setSelectedAddressId] = useState("")
	const [showAddressSelector, setShowAddressSelector] = useState(false)
	const [itemsProducts, setItemsProducts] = useState([])
	const [showLoadingModal, setShowLoadingModal] = useState(false)
	const [showSuccessModal, setShowSuccessModal] = useState(false)
	const [showPaymentModal, setShowPaymentModal] = useState(false)
	const [orderId, setOrderId] = useState("")

	// Get cart totals with fallback values
	const cartTotals = getCartTotals()
	const { subtotal = 0, shipping = 0, finalTotal = 0 } = cartTotals || {}

	useLayoutEffect(() => {
		// Calculate discount from localStorage if available
		const discountData = localStorage.getItem("discountData")
		if (discountData) {
			const { price, amount, percentage, code } = JSON.parse(discountData)
			setDiscountPrice(price)
			setDiscountAmount(amount)
			setDiscountPercentage(percentage)
			setDiscountCode(code)
		}

		// Example: Calculate cart total based on quantity tiers
		// Assuming each cart item has a 'prices' array: [price1, price2, price3]
		// price1: for qty 1-2, price2: for qty 3-9, price3: for qty >=10
		const updatedCart = cart.map((item, i) => {
			let price = item.prices[1] || 0
			let subTotal = item.prices[1] * item.quantity
			if (item.quantity >= 10) {
				price = item.prices[10] || price
				subTotal = item.prices[10] * item.quantity
			} else if (item.quantity >= 3) {
				price = item.prices[3] || price
				subTotal = item.prices[3] * item.quantity
			}
			return { ...item, calculatedPrice: price * item.quantity, price: price, subTotal: subTotal }
		})
		setItemsProducts(updatedCart)
		// You can use updatedCart for further calculations if needed
		// Load discount data from localStorage
		// Redirect to cart if cart is empty
		if (cart.length === 0) {
			router.push("/")
		}
	}, [router, cart, user])

	// Show loading state if cart is empty or still loading
	if (cart.length === 0) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="w-16 h-16 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin mx-auto mb-4"></div>
					<p className="text-lg text-gray-600">Laden...</p>
				</div>
			</div>
		)
	}

	const fillFormWithAddress = (address) => {
		setFormData((prev) => ({
			...prev,
			street: address.street || "",
			house: address.house || "",
			address: address.address || "",
			city: address.city || "",
			postalCode: address.postalCode || "",
			country: address.country || "netherlands",
		}))
		setShowAddressSelector(false)
	}

	const handleAddressSelect = (addressId) => {
		setSelectedAddressId(addressId)
		const selectedAddress = savedAddresses.find((addr) => addr._id === addressId)
		if (selectedAddress) {
			fillFormWithAddress(selectedAddress)
		}
	}

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}))
		// Clear error when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({
				...prev,
				[name]: "",
			}))
		}
	}

	const validateForm = () => {
		const newErrors = {}
		if (!formData.firstName.trim()) newErrors.firstName = "Voornaam is verplicht"
		if (!formData.lastName.trim()) newErrors.lastName = "Achternaam is verplicht"
		if (!formData.email.trim()) {
			newErrors.email = "E-mail is verplicht"
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "E-mail is ongeldig"
		}
		if (!formData.phone.trim()) newErrors.phone = "Telefoonnummer is verplicht"
		if (!formData.street.trim()) newErrors.street = "Straat is verplicht"
		if (!formData.house.trim()) newErrors.house = "Huisnummer is verplicht"
		if (!formData.postalCode.trim()) newErrors.postalCode = "Postcode is verplicht"
		if (!formData.city.trim()) newErrors.city = "Plaats is verplicht"
		if (!formData.paymentMethod) newErrors.paymentMethod = "Betaalmethode is verplicht"

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setIsSubmitting(true)
		setShowLoadingModal(true)

		if (validateForm()) {
			try {
				const userData = isGuest ? null : user

				const processedItems = cart.map((item) => {
					const getItemPrice = (item) => {
						if (!item.prices || typeof item.prices !== 'object') {
							return item.price || 0
						}

						if (item.quantity >= 10 && item.prices[10]) {
							return item.prices[10]
						} else if (item.quantity >= 3 && item.prices[3]) {
							return item.prices[3]
						} else if (item.prices[1]) {
							return item.prices[1]
						} else {
							return item.price || 0
						}
					}

					const calculatedPrice = getItemPrice(item)
					const itemTotal = calculatedPrice * item.quantity

					return {
						...item,
						price: calculatedPrice,
						totalPrice: itemTotal,
						originalPrice: item.prices?.[1] || item.price,
						priceTier: item.quantity >= 10 ? 10 : item.quantity >= 3 ? 3 : 1
					}
				})

				// First, create the order to get an order ID
				const orderResponse = await axiosInstance.post("/zonderrecepts/create-order", {
					...formData,
					user: userData,
					items: processedItems,
					discountPrice,
					discountAmount,
					discountPercentage,
					discountCode,
					site: "https://zonderrecept.com",
					paymentStatus: useWallet ? "pending" : "pending", // Mark as pending if using wallet
					paymentMethod: useWallet ? "wallet" : formData.paymentMethod,
					isGuestOrder: isGuest,
				})
				if (!orderResponse.data.status) {
					setErrors({
						submit: orderResponse.data.message || "Er is een fout opgetreden bij het aanmaken van de bestelling",
					})
					setIsSubmitting(false)
					setShowLoadingModal(false)
					return
				}
				const newOrderId = orderResponse.data.data.orderNumber
				setOrderId(newOrderId)

				// Store guest order reference in localStorage for tracking
				if (isGuest) {
					localStorage.setItem("guestOrderId", newOrderId)
					localStorage.setItem("guestOrderEmail", formData.email)
				}

				setIsSubmitting(false)
				setShowLoadingModal(false)
				setShowSuccessModal(true)

				// Clear cart after successful order
				clearCart()

				// Show payment modal after 2 seconds, then redirect immediately
				setTimeout(() => {
					setShowSuccessModal(false)
					setShowPaymentModal(true)
				}, 2000)

				setTimeout(() => {
					router.push(`/?orderConfirmed=true&orderId=${newOrderId}`)
				}, 3000)

			} catch (error) {
				console.error("Error during checkout:", error)
				setErrors({ submit: "Er is een fout opgetreden bij het verwerken van je bestelling" })
				setIsSubmitting(false)
				setShowLoadingModal(false)
			}

		}

	}

	const securityFeatures = [
		{
			icon: Shield,
			title: "100% Veilig",
			description: "SSL-versleuteling en veilige betalingen"
		},
		{
			icon: Lock,
			title: "Discrete Verpakking",
			description: "Anonieme verzending voor uw privacy"
		},
		{
			icon: Clock,
			title: "Snelle Levering",
			description: "Binnen 24-48 uur bij u thuis"
		}
	]

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="py-24">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					{/* Header */}
					<div className="text-center mb-16">
						<div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
							<CreditCard className="w-4 h-4 mr-2" />
							Veilig Afrekenen
						</div>
						<h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
							Voltooi Uw <span className="text-gray-900">Bestelling</span>
						</h1>
						<p className="text-xl text-gray-600 max-w-3xl mx-auto">
							Vul uw gegevens in voor een veilige en discrete levering van uw medicijnen
						</p>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
						{/* Left Column - Form */}
						<div className="lg:col-span-2">
							<div className="bg-white rounded-2xl border border-gray-200 p-12 shadow-sm">
								<form onSubmit={handleSubmit}>
									{/* Personal Information Section */}
									<div className="mb-12">
										<div className="flex items-center mb-8">
											<div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
												<User className="w-6 h-6 text-gray-700" />
											</div>
											<h2 className="text-2xl font-bold text-gray-900">Persoonlijke Gegevens</h2>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
											<div>
												<label htmlFor="firstName" className="block text-lg font-semibold text-gray-900 mb-3">
													Voornaam *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<User className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="text"
														id="firstName"
														name="firstName"
														required
														value={formData.firstName}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.firstName ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
													/>
												</div>
												{errors.firstName && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.firstName}
													</p>
												)}
											</div>
											<div>
												<label htmlFor="lastName" className="block text-lg font-semibold text-gray-900 mb-3">
													Achternaam *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<User className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="text"
														id="lastName"
														name="lastName"
														required
														value={formData.lastName}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.lastName ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
													/>
												</div>
												{errors.lastName && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.lastName}
													</p>
												)}
											</div>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
											<div>
												<label htmlFor="email" className="block text-lg font-semibold text-gray-900 mb-3">
													E-mail *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<Mail className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="email"
														id="email"
														name="email"
														required
														value={formData.email}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.email ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
													/>
												</div>
												{errors.email && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.email}
													</p>
												)}
											</div>
											<div>
												<label htmlFor="phone" className="block text-lg font-semibold text-gray-900 mb-3">
													Telefoonnummer *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<Phone className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="tel"
														id="phone"
														name="phone"
														required
														value={formData.phone}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.phone ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
														placeholder="+31 6 12345678"
													/>
												</div>
												{errors.phone && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.phone}
													</p>
												)}
											</div>
										</div>
									</div>

									{/* Delivery Address Section */}
									<div className="mb-12">
										<div className="flex items-center mb-8">
											<div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
												<MapPin className="w-6 h-6 text-gray-700" />
											</div>
											<h2 className="text-2xl font-bold text-gray-900">Bezorgadres</h2>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
											<div>
												<label htmlFor="street" className="block text-lg font-semibold text-gray-900 mb-3">
													Straat *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<MapPin className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="text"
														id="street"
														name="street"
														required
														value={formData.street}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.street ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
													/>
												</div>
												{errors.street && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.street}
													</p>
												)}
											</div>
											<div>
												<label htmlFor="house" className="block text-lg font-semibold text-gray-900 mb-3">
													Huisnummer *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<Home className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="text"
														id="house"
														name="house"
														required
														value={formData.house}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.house ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
													/>
												</div>
												{errors.house && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.house}
													</p>
												)}
											</div>
										</div>

										<div className="mb-8">
											<label htmlFor="address" className="block text-lg font-semibold text-gray-900 mb-3">
												Adresregel (optioneel)
											</label>
											<div className="relative group">
												<div className="absolute left-4 top-4">
													<Building className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
												</div>
												<input
													type="text"
													id="address"
													name="address"
													value={formData.address}
													onChange={handleChange}
													className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 hover:border-gray-300"
													placeholder="Appartement, suite, unit, etc."
												/>
											</div>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
											<div>
												<label htmlFor="postalCode" className="block text-lg font-semibold text-gray-900 mb-3">
													Postcode *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<MapPin className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="text"
														id="postalCode"
														name="postalCode"
														required
														value={formData.postalCode}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.postalCode ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
														placeholder="1234 AB"
													/>
												</div>
												{errors.postalCode && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.postalCode}
													</p>
												)}
											</div>
											<div>
												<label htmlFor="city" className="block text-lg font-semibold text-gray-900 mb-3">
													Plaats *
												</label>
												<div className="relative group">
													<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
														<Building className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
													</div>
													<input
														type="text"
														id="city"
														name="city"
														required
														value={formData.city}
														onChange={handleChange}
														className={`w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 ${errors.city ? "border-red-500" : "border-gray-200 hover:border-gray-300"
															}`}
													/>
												</div>
												{errors.city && (
													<p className="mt-2 text-sm text-red-600 flex items-center">
														<AlertTriangle className="w-4 h-4 mr-1" />
														{errors.city}
													</p>
												)}
											</div>
										</div>

										<div className="mb-8">
											<label htmlFor="country" className="block text-lg font-semibold text-gray-900 mb-3">
												Land *
											</label>
											<div className="relative group">
												<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
													<MapPin className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
												</div>
												<select
													id="country"
													name="country"
													required
													value={formData.country}
													onChange={handleChange}
													className="w-full pl-12 !text-black pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 hover:border-gray-300"
												>
													<option value="netherlands">Nederland</option>
													<option value="belgium">België</option>
													<option value="germany">Duitsland</option>
												</select>
											</div>
										</div>

										<div className="mb-8">
											<label htmlFor="notes" className="block text-lg font-semibold text-gray-900 mb-3">
												Opmerkingen (optioneel)
											</label>
											<div className="relative group">
												<div className="absolute left-4 top-4">
													<FileText className="w-5 h-5 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
												</div>
												<textarea
													id="notes"
													name="notes"
													value={formData.notes}
													onChange={handleChange}
													rows={3}
													className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all duration-300 hover:border-gray-300 resize-none"
													placeholder="Speciale instructies voor bezorging"
												></textarea>
											</div>
										</div>
									</div>

									{/* Payment Method Section */}
									<div className="mb-12">
										<div className="flex items-center mb-8">
											<div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
												<CreditCard className="w-6 h-6 text-gray-700" />
											</div>
											<h2 className="text-2xl font-bold text-gray-900">Betaalmethode</h2>
										</div>

										<div className="space-y-4">
											<div
												className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.paymentMethod === "banktransfer"
													? "border-gray-400 bg-gray-50 shadow-sm"
													: "border-gray-200 hover:border-gray-300 hover:shadow-sm"
													}`}
												onClick={() => setFormData({ ...formData, paymentMethod: "banktransfer" })}
											>
												<label className="flex items-center cursor-pointer">
													<input
														type="radio"
														name="paymentMethod"
														value="banktransfer"
														checked={formData.paymentMethod === "banktransfer"}
														onChange={handleChange}
														className="w-5 h-5 text-gray-600 focus:ring-gray-500 border-gray-300"
													/>
													<span className="ml-4 text-lg font-semibold text-gray-900">Bankoverschrijving</span>
												</label>
											</div>
											{errors.paymentMethod && (
												<p className="mt-2 text-sm text-red-600 flex items-center">
													<AlertTriangle className="w-4 h-4 mr-1" />
													{errors.paymentMethod}
												</p>
											)}
										</div>
									</div>

									{/* Error Display */}
									{errors.submit && (
										<div className="mb-8 p-6 bg-red-50 border-2 border-red-200 rounded-xl flex items-start">
											<AlertCircle className="text-red-500 mr-4 mt-1 flex-shrink-0 w-6 h-6" />
											<p className="text-red-700 text-lg">{errors.submit}</p>
										</div>
									)}

									{/* Submit Button */}
									<button
										type="submit"
										disabled={isSubmitting}
										className="w-full bg-gray-900 text-white py-6 rounded-xl font-bold text-xl hover:bg-gray-800 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
									>
										{isSubmitting ? (
											<>
												<div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
												Bezig met verwerken...
											</>
										) : (
											<>
												Bestelling Plaatsen
												<ArrowRight className="w-6 h-6 ml-3" />
											</>
										)}
									</button>
								</form>
							</div>
						</div>

						{/* Right Column - Order Summary */}
						<div className="lg:col-span-1">
							<div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm sticky top-6">
								<div className="flex items-center mb-8">
									<div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
										<Package className="w-6 h-6 text-gray-700" />
									</div>
									<h2 className="text-2xl font-bold text-gray-900">Bestelling</h2>
								</div>

								<div className="space-y-6 mb-8">
									{itemsProducts.map((item) => (
										<div key={item.id} className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200">
											<div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 border-gray-200">
												<img
													src={item.image || "/placeholder.svg?height=64&width=64&query=medicine"}
													alt={item.name}
													className="h-full w-full object-cover object-center"
												/>
											</div>
											<div className="ml-4 flex-grow">
												<h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
												<p className="text-gray-600">{item.dosage}</p>
												<div className="flex justify-between mt-2">
													<p className="text-gray-600">
														{item.quantity} x €{item?.price}
													</p>
													<p className="text-lg font-bold text-gray-900">
														€{(item.totalPrice || (item.price * item.quantity))}
													</p>
												</div>
											</div>
										</div>
									))}
								</div>

								<div className="border-t-2 border-gray-200 pt-6 space-y-4">
									<div className="flex justify-between text-lg">
										<p className="text-gray-600">Subtotaal</p>
										<p className="font-bold text-gray-900">€{subtotal}</p>
									</div>
									<div className="flex justify-between text-lg">
										<p className="text-gray-600">Verzendkosten</p>
										<p className="font-bold text-gray-900">€{shipping}</p>
									</div>
									{discountAmount > 0 && (
										<div className="flex justify-between text-lg text-green-600">
											<p>Korting {discountCode ? `(${discountCode})` : ""}</p>
											<p className="font-bold">-€{discountAmount}</p>
										</div>
									)}
									<div className="flex justify-between text-xl font-bold pt-4 border-t-2 border-gray-200">
										<p>Totaal</p>
										<p className="text-gray-900">€{finalTotal}</p>
									</div>
								</div>

								<div className="mt-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
									<div className="flex items-center">
										<div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
											<Truck className="w-6 h-6 text-gray-700" />
										</div>
										<div>
											<p className="text-lg font-bold text-gray-900">Verzending</p>
											<p className="text-gray-600">Levering binnen 1-2 werkdagen</p>
										</div>
									</div>
								</div>
							</div>

							{/* Security Features */}
							<div className="mt-8 bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
								<h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Veilige & Discrete Service</h3>
								<div className="space-y-4">
									{securityFeatures.map((feature, index) => {
										const IconComponent = feature.icon
										return (
											<div key={index} className="flex items-center">
												<div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
													<IconComponent className="w-5 h-5 text-gray-700" />
												</div>
												<div>
													<p className="font-semibold text-gray-900">{feature.title}</p>
													<p className="text-gray-600 text-sm">{feature.description}</p>
												</div>
											</div>
										)
									})}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Loading Modal */}
			{showLoadingModal && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
					<div className="bg-white rounded-2xl p-12 max-w-md mx-4 shadow-lg">
						<div className="text-center">
							<div className="w-16 h-16 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin mx-auto mb-6"></div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">
								Bezig met Verwerken
							</h3>
							<p className="text-gray-600">
								We verwerken uw bestelling en bereiden alles voor...
							</p>
						</div>
					</div>
				</div>
			)}

			{/* Success Modal */}
			{showSuccessModal && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
					<div className="bg-white rounded-2xl p-12 max-w-lg mx-4 shadow-lg">
						<div className="text-center">
							<div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
								<Check className="w-10 h-10 text-green-600" />
							</div>
							<h3 className="text-3xl font-bold text-gray-900 mb-4">
								Bestelling Succesvol!
							</h3>
							<p className="text-gray-600 mb-6 text-lg">
								Uw bestelling is succesvol geplaatst en wordt verwerkt.
							</p>

							<div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-200">
								<div className="flex items-center justify-center mb-3">
									<Package className="w-6 h-6 text-gray-600 mr-2" />
									<span className="font-semibold text-gray-600">Bestelling #{orderId?.slice(-8)}</span>
								</div>
								<p className="text-sm text-gray-600">
									U ontvangt binnenkort een bevestigingsmail met alle details.
								</p>
							</div>

							<div className="space-y-3 text-sm text-gray-600">
								<div className="flex items-center justify-center">
									<div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
									Bestelling wordt voorbereid
								</div>
								<div className="flex items-center justify-center">
									<div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
									Discrete verzending binnen 24-48 uur
								</div>
								<div className="flex items-center justify-center">
									<div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
									Tracking informatie volgt per email
								</div>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Payment Modal */}
			{showPaymentModal && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
					<div className="bg-white rounded-2xl p-12 max-w-lg mx-4 shadow-lg">
						<div className="text-center">
							<div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
								<Mail className="w-10 h-10 text-blue-600" />
							</div>
							<h3 className="text-3xl font-bold text-gray-900 mb-4">
								Controleer Uw Email
							</h3>
							<p className="text-gray-600 mb-6 text-lg">
								We hebben een email gestuurd met betalingsinstructies voor uw bestelling.
							</p>

							<div className="bg-blue-50 rounded-xl p-6 mb-6 border border-blue-200">
								<div className="flex items-center justify-center mb-3">
									<CreditCard className="w-6 h-6 text-blue-600 mr-2" />
									<span className="font-semibold text-blue-600">Bestelling #{orderId?.slice(-8)}</span>
								</div>
								<p className="text-sm text-gray-600">
									Volg de instructies in de email om uw betaling te voltooien.
								</p>
							</div>

							<div className="space-y-4 mb-6">
								<div className="flex items-center justify-center p-3 bg-gray-50 rounded-xl">
									<div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3 text-white font-bold text-sm">1</div>
									<span className="text-gray-700">Controleer uw email inbox</span>
								</div>
								<div className="flex items-center justify-center p-3 bg-gray-50 rounded-xl">
									<div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3 text-white font-bold text-sm">2</div>
									<span className="text-gray-700">Klik op de betalingslink</span>
								</div>
								<div className="flex items-center justify-center p-3 bg-gray-50 rounded-xl">
									<div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3 text-white font-bold text-sm">3</div>
									<span className="text-gray-700">Voltooi uw betaling</span>
								</div>
							</div>

							<div className="bg-yellow-50 rounded-xl p-4 mb-6 border border-yellow-200">
								<div className="flex items-center justify-center">
									<AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
									<span className="text-yellow-700 font-medium text-sm">
										Belangrijk: Controleer ook uw spam folder
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
