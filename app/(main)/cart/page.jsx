"use client"

import { Minus, Plus, Trash2, ArrowLeft, ArrowRight, Tag, Truck, ShoppingCart } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cart-context"
import { toast } from "sonner"

export default function CartPage() {
	const { cart, removeFromCart, updateQuantity, getCartTotals } = useCart()
	const [promoCode, setPromoCode] = useState("")
	const [appliedPromo, setAppliedPromo] = useState(null)
	const router = useRouter()

	// Valid promo codes
	const promoCodes = {
		WELCOME10: { discount: 0.1, type: "percentage", description: "10% korting voor nieuwe klanten" },
		SAVE5: { discount: 5, type: "fixed", description: "€5 korting op uw bestelling" },
		FREESHIP: { discount: 0, type: "shipping", description: "Gratis verzending" },
	}

	const applyPromoCode = () => {
		const code = promoCodes[promoCode.toUpperCase()]
		if (code) {
			setAppliedPromo({ code: promoCode.toUpperCase(), ...code })
			setPromoCode("")
			toast.success("Promocode toegepast!")
		} else {
			toast.error("Ongeldige promocode")
		}
	}

	const removePromoCode = () => {
		setAppliedPromo(null)
		toast.success("Promocode verwijderd")
	}

	// Calculate totals with proper tiered pricing
	const { subtotal, savings } = getCartTotals()
	const shippingCost = 5

	let discount = 0
	if (appliedPromo) {
		if (appliedPromo.type === "percentage") {
			discount = subtotal * appliedPromo.discount
		} else if (appliedPromo.type === "fixed") {
			discount = appliedPromo.discount
		}
	}

	const total = subtotal - discount + shippingCost

	// Handle quantity updates with proper price calculation
	const handleQuantityUpdate = (productId, newQuantity) => {
		if (newQuantity < 1) {
			removeFromCart(productId)
			toast.success("Product verwijderd uit winkelwagen")
			return
		}

		const product = cart.find(item => item.id === productId)
		if (product && newQuantity > (product.maxQuantity || 30)) {
			toast.error(`Maximum aantal van ${product.maxQuantity || 30} bereikt`)
			return
		}

		updateQuantity(productId, newQuantity)
		toast.success("Aantal bijgewerkt")
	}

	// Handle item removal
	const handleRemoveItem = (productId) => {
		removeFromCart(productId)
		toast.success("Product verwijderd uit winkelwagen")
	}

	if (cart.length === 0) {
		return (
			<div className="bg-gray-50 min-h-screen py-20">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<div className="bg-white rounded-2xl p-12 shadow-sm">
						<div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
							<ShoppingCart className="w-12 h-12 text-gray-400" />
						</div>
						<h2 className="text-2xl font-bold text-gray-900 mb-4">Uw winkelwagen is leeg</h2>
						<p className="text-gray-600 mb-8">Voeg producten toe om te beginnen met winkelen</p>
						<button
							onClick={() => router.push("/medicijnen")}
							className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
						>
							Verder Winkelen
						</button>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="bg-gray-50 min-h-screen py-12">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Winkelwagen</h1>
						<p className="text-gray-600">{cart.length} {cart.length === 1 ? 'item' : 'items'} in uw winkelwagen</p>
					</div>
					<button
						onClick={() => router.push("/medicijnen")}
						className="flex items-center text-green-600 hover:text-green-700 font-medium"
					>
						<ArrowLeft className="w-4 h-4 mr-2" />
						Verder Winkelen
					</button>
				</div>

				<div className="grid lg:grid-cols-3 gap-8">
					{/* Cart Items */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-2xl shadow-sm overflow-hidden">
							{cart.map((item, index) => {
								// Calculate price based on quantity tiers
								const getItemPrice = (item) => {
									if (!item.prices || typeof item.prices !== 'object') {
										return item.price || 0
									}

									// Check for quantity-based pricing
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

								const currentPrice = getItemPrice(item)
								const itemTotal = currentPrice * item.quantity

								return (
									<div key={item.id} className={`p-6 ${index !== cart.length - 1 ? "border-b border-gray-200" : ""}`}>
										<div className="flex items-center space-x-4">
											{/* Product Image */}
											<div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
												<img
													src={item.image || "/placeholder.svg"}
													alt={item.name}
													className="w-full h-full object-cover object-center"
												/>
											</div>

											{/* Product Info */}
											<div className="flex-1">
												<div className="flex justify-between items-start mb-2">
													<div>
														<h3 className="font-semibold text-gray-900">{item.name}</h3>
														{item.dosage && (
															<p className="text-sm text-gray-500">{item.dosage}</p>
														)}
													</div>
													<button
														onClick={() => handleRemoveItem(item.id)}
														className="text-red-500 hover:text-red-700 p-1 transition-colors"
													>
														<Trash2 className="w-4 h-4" />
													</button>
												</div>

												<div className="flex items-center justify-between">
													{/* Price */}
													<div className="flex flex-col">
														<div className="flex items-center space-x-2">
															<span className="font-bold text-gray-900">€{currentPrice.toFixed(2)}</span>
															{item.prices && item.prices[1] && currentPrice < item.prices[1] && (
																<span className="text-sm text-gray-500 line-through">€{item.prices[1].toFixed(2)}</span>
															)}
														</div>
														<span className="text-sm text-gray-500">
															{item.quantity} x €{currentPrice.toFixed(2)} = €{itemTotal.toFixed(2)}
														</span>
													</div>

													{/* Quantity Controls */}
													<div className="flex items-center space-x-3">
														<button
															onClick={() => handleQuantityUpdate(item.id, item.quantity - 1)}
															className="w-8 h-8 text-black rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
															disabled={item.quantity <= 1}
														>
															<Minus className="w-4 h-4" />
														</button>
														<span className="font-semibold text-black w-8 text-center">{item.quantity}</span>
														<button
															onClick={() => handleQuantityUpdate(item.id, item.quantity + 1)}
															className="w-8 h-8 text-black rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
															disabled={item.quantity >= (item.maxQuantity || 30)}
														>
															<Plus className="w-4 h-4" />
														</button>
													</div>
												</div>

												{/* Stock Status and Quantity Tiers */}
												<div className="mt-2 space-y-1">
													{item.quantity >= (item.maxQuantity || 30) && (
														<p className="text-sm text-orange-600">Maximum aantal bereikt</p>
													)}
													{item.inStock ? (
														<p className="text-sm text-green-600">Op voorraad</p>
													) : (
														<p className="text-sm text-red-600">Niet op voorraad</p>
													)}
													{/* Show quantity tier savings */}
													{item.prices && item.prices[1] && currentPrice < item.prices[1] && (
														<p className="text-sm text-green-600">
															Besparing: €{((item.prices[1] - currentPrice) * item.quantity).toFixed(2)}
														</p>
													)}
												</div>
											</div>
										</div>
									</div>
								)
							})}
						</div>
					</div>

					{/* Order Summary */}
					<div className="lg:col-span-1">
						<div className="bg-white rounded-2xl shadow-sm p-6 sticky top-4">
							<h2 className="text-xl font-bold text-gray-900 mb-6">Bestelling Overzicht</h2>

							{/* Promo Code */}
							<div className="mb-6">
								<label className="block text-sm font-medium text-gray-700 mb-2">Promocode</label>
								<div className="flex space-x-2">
									<input
										type="text"
										value={promoCode}
										onChange={(e) => setPromoCode(e.target.value)}
										placeholder="Voer code in"
										className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
									/>
									<button
										onClick={applyPromoCode}
										className="bg-gray-900 text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
									>
										<Tag className="w-4 h-4" />
									</button>
								</div>
								{appliedPromo && (
									<div className="mt-2 flex items-center justify-between bg-green-50 p-2 rounded-lg">
										<span className="text-sm text-green-700">{appliedPromo.description}</span>
										<button onClick={removePromoCode} className="text-green-600 hover:text-green-800">
											<Trash2 className="w-4 h-4" />
										</button>
									</div>
								)}
							</div>

							{/* Price Breakdown */}
							<div className="space-y-3 mb-6">
								<div className="flex justify-between">
									<span className="text-gray-600">Subtotaal</span>
									<span className="font-semibold text-black">€{subtotal.toFixed(2)}</span>
								</div>

								{savings > 0 && (
									<div className="flex justify-between text-green-600">
										<span>Besparing (korting)</span>
										<span className="text-black">-€{savings.toFixed(2)}</span>
									</div>
								)}

								{appliedPromo && discount > 0 && (
									<div className="flex justify-between text-green-600">
										<span>Promocode korting</span>
										<span className="text-black">-€{discount.toFixed(2)}</span>
									</div>
								)}

								<div className="flex justify-between">
									<span className="text-gray-600 flex items-center">
										<Truck className="w-4 h-4 mr-1" />
										Verzendkosten
									</span>
									<span className="font-semibold text-black">{shippingCost === 0 ? "Gratis" : `€${shippingCost.toFixed(2)}`}</span>
								</div>


							</div>

							<div className="border-t border-gray-200 pt-4 mb-6">
								<div className="flex justify-between items-center">
									<span className="text-lg font-bold text-gray-900">Totaal</span>
									<span className="text-2xl font-bold text-gray-900">€{total.toFixed(2)}</span>
								</div>
							</div>

							{/* Checkout Button */}
							<button
								onClick={() => router.push("/checkout")}
								className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
							>
								Naar Checkout
								<ArrowRight className="ml-2 w-5 h-5" />
							</button>

							{/* Security Badge */}
							<div className="mt-4 text-center">
								<p className="text-xs text-gray-500 flex items-center justify-center">
									<svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
										<path
											fillRule="evenodd"
											d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
											clipRule="evenodd"
										/>
									</svg>
									Veilig betalen met SSL encryptie
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
