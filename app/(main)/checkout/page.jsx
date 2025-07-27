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

	// useEffect(() => {
	// 	// Fetch saved addresses if user is logged in
	// 	if (user?._id) {
	// 		fetchSavedAddresses()
	// 	}
	// }, [user])

	// const fetchSavedAddresses = async () => {
	// 	try {
	// 		const response = await axiosInstance.get(`/addresses/user/${user._id}`)
	// 		if (response.data.status) {
	// 			setSavedAddresses(response.data.data)
	// 			// Auto-select default address if exists
	// 			const defaultAddress = response.data.data.find((addr) => addr.isDefault)
	// 			if (defaultAddress) {
	// 				setSelectedAddressId(defaultAddress._id)
	// 				fillFormWithAddress(defaultAddress)
	// 			}
	// 		}
	// 	} catch (error) {
	// 		console.error("Error fetching saved addresses:", error)
	// 	}
	// }

	const fillFormWithAddress = (address) => {
		setFormData((prev) => ({
			...prev,
			firstName: address.firstName,
			lastName: address.lastName,
			phone: address.phone || prev.phone,
			street: address.street,
			house: address.house,
			address: address.address,
			city: address.city,
			postalCode: address.postalCode,
			country: address.country,
		}))
	}

	const handleAddressSelect = (addressId) => {
		const address = savedAddresses.find((addr) => addr._id === addressId)
		if (address) {
			setSelectedAddressId(addressId)
			fillFormWithAddress(address)
			setShowAddressSelector(false)
		}
	}

	// Use cart context for proper tiered pricing calculation
	const { subtotal } = getCartTotals()
	const shipping = 5
	const total = subtotal + shipping
	const finalTotal = discountPrice > 0 ? Number.parseFloat(discountPrice) : total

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
		if (!formData.address.trim()) newErrors.address = "Adres is verplicht"
		if (!formData.street.trim()) newErrors.street = "Straat is verplicht"
		if (!formData.house.trim()) newErrors.house = "Huisnummer is verplicht"
		if (!formData.city.trim()) newErrors.city = "Plaats is verplicht"
		if (!formData.postalCode.trim()) newErrors.postalCode = "Postcode is verplicht"
		if (!formData.paymentMethod && !useWallet) newErrors.paymentMethod = "Selecteer een betaalmethode"
		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		if (!validateForm()) {
			toast.error("Vul alle verplichte velden correct in.")
			return
		}
		setIsSubmitting(true)
		try {
			// Prepare user data - either logged in user or guest data
			const userData = user
				? user
				: {
					email: formData.email,
					name: `${formData.firstName} ${formData.lastName}`,
					role: "guest",
				}
			// Calculate proper prices for each item based on quantity tiers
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
				return
			}
			const orderId = orderResponse.data.data._id
			// Store guest order reference in localStorage for tracking
			if (isGuest) {
				localStorage.setItem("guestOrderId", orderId)
				localStorage.setItem("guestOrderEmail", formData.email)
			}
			setIsSubmitting(false)
			// // If using wallet, check balance and process payment
			// router.push(`/checkout/success?orderId=${orderId}`)
			toast.success("Bestelling succesvol geplaatst! Je wordt doorgestuurd naar de betaalpagina.", {
				duration: 5000,
				onDismiss: () => {
					router.push(`/`)
				},
			})
			// Regular payment flow
			clearCart()
		} catch (error) {
			console.error("Error during checkout:", error)
			setErrors({ submit: "Er is een fout opgetreden bij het verwerken van je bestelling" })
			setIsSubmitting(false)
		}

	}

	return (
		<div className="bg-gray-50 py-12">
			<div className="container mx-auto px-4">
				<div className="max-w-6xl mx-auto">
					<h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Afrekenen</h1>

					<div className="flex flex-col lg:flex-row gap-8">
						{/* Left Column - Form */}
						<div className="lg:w-2/3">
							<div className="bg-white rounded-xl shadow-md p-6 mb-6">
								<form onSubmit={handleSubmit}>
									<>
										<h2 className="text-xl font-semibold mb-6 flex items-center text-black">
											<User className="mr-2" size={20} />
											Persoonlijke gegevens
										</h2>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
											<div>
												<label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
													Voornaam *
												</label>
												<div className="relative">
													<User
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="text"
														id="firstName"
														name="firstName"
														required
														value={formData.firstName}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.firstName ? "border-red-500" : "border-gray-300"
															}`}
													/>
												</div>
												{errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
											</div>
											<div>
												<label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
													Achternaam *
												</label>
												<div className="relative">
													<User
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="text"
														id="lastName"
														name="lastName"
														required
														value={formData.lastName}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.lastName ? "border-red-500" : "border-gray-300"
															}`}
													/>
												</div>
												{errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
											</div>
										</div>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
											<div>
												<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
													E-mail *
												</label>
												<div className="relative">
													<Mail
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="email"
														id="email"
														name="email"
														required
														value={formData.email}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.email ? "border-red-500" : "border-gray-300"
															}`}
													/>
												</div>
												{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
											</div>
											<div>
												<label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
													Telefoonnummer *
												</label>
												<div className="relative">
													<Phone
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="tel"
														id="phone"
														name="phone"
														required
														value={formData.phone}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.phone ? "border-red-500" : "border-gray-300"
															}`}
														placeholder="+31 6 12345678"
													/>
												</div>
												{errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
											</div>
										</div>
										<h2 className="text-xl font-semibold mb-6 flex items-center mt-8 text-black">
											<MapPin className="mr-2" size={20} />
											Bezorgadres
										</h2>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
											<div>
												<label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-1">
													Straat *
												</label>
												<div className="relative">
													<MapPin
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="text"
														id="street"
														name="street"
														required
														value={formData.street}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.street ? "border-red-500" : "border-gray-300"
															}`}
													/>
												</div>
												{errors.street && <p className="mt-1 text-sm text-red-600">{errors.street}</p>}
											</div>
											<div>
												<label htmlFor="house" className="block text-sm font-medium text-gray-700 mb-1">
													Huisnummer *
												</label>
												<div className="relative">
													<Home
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="text"
														id="house"
														name="house"
														required
														value={formData.house}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.house ? "border-red-500" : "border-gray-300"
															}`}
													/>
												</div>
												{errors.house && <p className="mt-1 text-sm text-red-600">{errors.house}</p>}
											</div>
										</div>
										<div className="mb-6">
											<label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
												Adresregel *
											</label>
											<div className="relative">
												<Building
													className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
													size={18}
												/>
												<input
													type="text"
													id="address"
													name="address"
													required
													value={formData.address}
													onChange={handleChange}
													className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
													placeholder="Appartement, suite, unit, etc."
												/>
											</div>
										</div>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
											<div>
												<label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
													Postcode *
												</label>
												<div className="relative">
													<MapPin
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="text"
														id="postalCode"
														name="postalCode"
														required
														value={formData.postalCode}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.postalCode ? "border-red-500" : "border-gray-300"
															}`}
														placeholder="1234 AB"
													/>
												</div>
												{errors.postalCode && <p className="mt-1 text-sm text-red-600">{errors.postalCode}</p>}
											</div>
											<div>
												<label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
													Plaats *
												</label>
												<div className="relative">
													<Building
														className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
														size={18}
													/>
													<input
														type="text"
														id="city"
														name="city"
														required
														value={formData.city}
														onChange={handleChange}
														className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.city ? "border-red-500" : "border-gray-300"
															}`}
													/>
												</div>
												{errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
											</div>
										</div>
										<div className="mb-6">
											<label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
												Land *
											</label>
											<div className="relative">
												<MapPin
													className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
													size={18}
												/>
												<select
													id="country"
													name="country"
													required
													value={formData.country}
													onChange={handleChange}
													className="w-full pl-10 pr-4 py-2 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
												>
													<option value="netherlands">Nederland</option>
													<option value="belgium">België</option>
													<option value="germany">Duitsland</option>
												</select>
											</div>
										</div>
										<div className="mb-6">
											<label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
												Opmerkingen (optioneel)
											</label>
											<div className="relative">
												<FileText className="absolute left-3 top-3 text-gray-400" size={18} />
												<textarea
													id="notes"
													name="notes"
													value={formData.notes}
													onChange={handleChange}
													rows={3}
													className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
													placeholder="Speciale instructies voor bezorging"
												></textarea>
											</div>
										</div>

										<h2 className="text-xl font-semibold mb-6 flex items-center text-black">
											<CreditCard className="mr-2" size={20} />
											Betaalmethode
										</h2>
										<div className="mb-6 space-y-3">
											{/* <div
												className={`p-4 border rounded-lg cursor-pointer ${formData.paymentMethod === "crypto"
													? "border-green-500 bg-green-50"
													: "border-gray-200 hover:border-gray-300"
													}`}
											// onClick={() => setFormData({ ...formData, paymentMethod: "crypto" })}
											>
												<label className="flex items-center cursor-pointer">
													<input
														disabled
														type="radio"
														name="paymentMethod"
														value="crypto"
														checked={formData.paymentMethod === "crypto"}
														onChange={handleChange}
														className="h-4 w-4 disabled text-green-600 focus:ring-green-500 border-gray-300"
													/>
													<span className="text-black flex items-center gap-1">
														<svg width="64px" height="34px" viewBox="0 -0.5 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M33.2538 16.1292C33.2538 25.0371 26.0329 32.2584 17.1255 32.2584C8.21799 32.2584 0.99707 25.0371 0.99707 16.1292C0.99707 7.22128 8.21799 0 17.1255 0C26.0329 0 33.2538 7.22128 33.2538 16.1292ZM21.0002 10.1366C23.2438 10.9071 24.8849 12.0607 24.5629 14.2077C24.3291 15.7799 23.4543 16.5403 22.2921 16.8065C23.8866 17.6335 24.4301 19.2029 23.9251 21.1005C22.9664 23.8314 20.6874 24.0613 17.6562 23.4905L16.9202 26.4261L15.1434 25.9844L15.8693 23.0882C15.4087 22.9742 14.9379 22.8522 14.4529 22.7221L13.724 25.6325L11.9492 25.1908L12.6842 22.2491L9.10534 21.3496L9.98817 19.3226C9.98817 19.3226 11.2982 19.6685 11.28 19.6433C11.7832 19.7673 12.0069 19.4406 12.095 19.2238L14.0895 11.256C14.1117 10.8798 13.9811 10.4059 13.2613 10.2264C13.2886 10.2072 11.9705 9.90669 11.9705 9.90669L12.4433 8.01585L16.0272 8.90026L16.7562 5.99188L18.532 6.43358L17.8182 9.28448C18.2961 9.39238 18.776 9.5023 19.2427 9.61828L19.9514 6.78553L21.7282 7.22724L21.0002 10.1366ZM16.7488 14.9882C17.9591 15.3091 20.5928 16.0074 21.0519 14.1765C21.5202 12.3033 18.9615 11.7376 17.7087 11.4606L17.7086 11.4606L17.7085 11.4606C17.5666 11.4292 17.4414 11.4015 17.3393 11.3761L16.4545 14.9117C16.5388 14.9325 16.6378 14.9588 16.7488 14.9882ZM15.3775 20.6807C16.8271 21.0626 19.9976 21.8977 20.5021 19.8803C21.0185 17.8175 17.9445 17.1305 16.4446 16.7952L16.4441 16.7951C16.2767 16.7577 16.129 16.7247 16.008 16.6946L15.032 20.5913C15.1311 20.6158 15.2472 20.6464 15.3771 20.6806L15.3775 20.6807Z" fill="#F7931A"></path> </g></svg>
														<strong className="text-sm">binnenkort beschikbaar</strong>
													</span>
												</label>
											</div> */}
											<div
												className={`p-4 border rounded-lg cursor-pointer ${formData.paymentMethod === "banktransfer"
													? "border-green-500 bg-green-50"
													: "border-gray-200 hover:border-gray-300"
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
														className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300"
													/>
													<span className="ml-3 text-black">Bankoverschrijving</span>
												</label>
											</div>
											{errors.paymentMethod && <p className="mt-1 text-sm text-red-600">{errors.paymentMethod}</p>}
										</div>
										{errors.submit && (
											<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
												<AlertCircle className="text-red-500 mr-3 mt-0.5 flex-shrink-0" size={18} />
												<p className="text-red-700">{errors.submit}</p>
											</div>
										)}
										<div className="flex sm:justify-between sm:flex-row flex-col gap-2">

											<button
												type="submit"
												disabled={isSubmitting}
												className={`px-6 py-3 cursor-pointer bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
													}`}
											>
												{isSubmitting ? "Verwerken..." : "Bestelling plaatsen"}
												{!isSubmitting && <ChevronRight className="ml-2" size={18} />}
											</button>
										</div>


									</>

								</form>
							</div>
						</div>
						{/* Right Column - Order Summary */}
						<div className="lg:w-1/3">
							<div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
								<h2 className="text-xl font-semibold mb-6 text-black">Bestelling</h2>
								<div className="space-y-4 mb-6">
									{itemsProducts.map((item) => {
										// const currentPrice = getProductPrice(item, item.quantity)
										return (
											<div key={item.id} className="flex items-center">
												<div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
													<img
														src={item.image || "/placeholder.svg?height=64&width=64&query=medicine"}
														alt={item.name}
														className="h-full w-full object-cover object-center"
													/>
												</div>
												<div className="ml-4 flex-grow">
													<h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
													<p className="text-sm text-gray-500">{item.dosage}</p>
													<div className="flex justify-between mt-1">
														<p className="text-sm text-gray-500">
															{item.quantity} x €{item?.price.toFixed(2)}
														</p>
														<p className="text-sm font-medium text-black">
															€{(item.totalPrice || (item.price * item.quantity)).toFixed(2)}
														</p>
													</div>
												</div>
											</div>
										)
									})}
								</div>
								<div className="border-t border-gray-200 pt-4 space-y-2">
									<div className="flex justify-between text-sm text-black">
										<p className="text-gray-600">Subtotaal</p>
										<p className="font-medium">€{subtotal.toFixed(2)}</p>
									</div>
									<div className="flex justify-between text-sm text-black">
										<p className="text-gray-600">Verzendkosten</p>
										<p className="font-medium">€{shipping.toFixed(2)}</p>
									</div>
									{discountAmount > 0 && (
										<div className="flex justify-between text-sm text-green-600">
											<p>Korting {discountCode ? `(${discountCode})` : ""}</p>
											<p className="font-medium">-€{discountAmount.toFixed(2)}</p>
										</div>
									)}
									<div className="flex justify-between text-base text-black font-medium pt-2 border-t border-gray-200 mt-2">
										<p>Totaal</p>
										<p>€{finalTotal.toFixed(2)}</p>
									</div>
								</div>
								<div className="mt-6 bg-gray-50 p-4 rounded-lg">
									<div className="flex items-center">
										<Truck className="text-gray-500 mr-3" size={20} />
										<div>
											<p className="text-sm font-medium text-black">Verzending</p>
											<p className="text-xs text-gray-500">Levering binnen 1-2 werkdagen</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
