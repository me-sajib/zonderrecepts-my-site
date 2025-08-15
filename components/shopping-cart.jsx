"use client"

import { Minus, Plus, Trash2, ArrowLeft, ArrowRight, Tag, Truck, Shield, ShoppingCart } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cart-context"

export default function ShoppingCart() {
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
		} else {
			alert("Ongeldige promocode")
		}
	}

	const removePromoCode = () => {
		setAppliedPromo(null)
	}

	// Calculate totals
	const { subtotal, savings } = getCartTotals()
	const shippingCost = appliedPromo?.type === "shipping" ? 0 : subtotal >= 25 ? 0 : 4.95

	let discount = 0
	if (appliedPromo) {
		if (appliedPromo.type === "percentage") {
			discount = subtotal * appliedPromo.discount
		} else if (appliedPromo.type === "fixed") {
			discount = appliedPromo.discount
		}
	}

	const total = subtotal - discount + shippingCost

	if (cart.length === 0) {
		return (
			<section className="py-20 bg-gray-50">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<div className="bg-white rounded-2xl p-12 shadow-soft">
						<div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
							<ShoppingCart className="w-12 h-12 text-blue-600" />
						</div>
						<h2 className="text-2xl font-bold text-gray-900 mb-4">Uw winkelwagen is leeg</h2>
						<p className="text-gray-600 mb-8">Voeg producten toe om te beginnen met winkelen</p>
						<button
							onClick={() => router.push("/")}
							className="btn btn-primary px-8 py-3 text-lg shadow-soft hover:shadow-lg transition-all duration-300"
						>
							Verder Winkelen
						</button>
					</div>
				</div>
			</section>
		)
	}

	return (
		<section className="py-20 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Winkelwagen</h1>
						<p className="text-gray-600">{cart.length} items in uw winkelwagen</p>
					</div>
					<button
						onClick={() => router.push("/")}
						className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
					>
						<ArrowLeft className="w-4 h-4 mr-2" />
						Verder Winkelen
					</button>
				</div>

				<div className="grid lg:grid-cols-3 gap-8">
					{/* Cart Items */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-2xl shadow-soft overflow-hidden">
							{cart.map((item, index) => (
								<div key={item.id} className={`p-6 ${index !== cart.length - 1 ? "border-b border-gray-100" : ""}`}>
									<div className="flex items-center space-x-4">
										{/* Product Image */}
										<img
											src={item.image || "/placeholder.svg"}
											alt={item.name}
											className="w-20 h-20 object-cover rounded-lg bg-gray-100"
										/>

										{/* Product Info */}
										<div className="flex-1">
											<div className="flex justify-between items-start mb-2">
												<div>
													<h3 className="font-semibold text-gray-900">{item.name}</h3>
												</div>
												<button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-1 transition-colors">
													<Trash2 className="w-4 h-4" />
												</button>
											</div>

											<div className="flex items-center justify-between">
												{/* Price */}
												<div className="flex items-center space-x-2">
													<span className="font-bold text-gray-900">€{item.price}</span>
													{item.originalPrice && (
														<span className="text-sm text-gray-500 line-through">€{item.originalPrice}</span>
													)}
												</div>

												{/* Quantity Controls */}
												<div className="flex items-center space-x-3">
													<button
														onClick={() => updateQuantity(item.id, item.quantity - 1)}
														className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50"
														disabled={item.quantity <= 1}
													>
														<Minus className="w-4 h-4" />
													</button>
													<span className="font-semibold text-gray-900 w-8 text-center">{item.quantity}</span>
													<button
														onClick={() => updateQuantity(item.id, item.quantity + 1)}
														className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50"
														disabled={item.quantity >= (item.maxQuantity || 10)}
													>
														<Plus className="w-4 h-4" />
													</button>
												</div>
											</div>

											{/* Stock Status */}
											<div className="mt-2">
												{item.quantity >= (item.maxQuantity || 10) && (
													<p className="text-sm text-orange-600">Maximum aantal bereikt</p>
												)}
												{item.inStock ? (
													<p className="text-sm text-green-600 font-medium">Op voorraad</p>
												) : (
													<p className="text-sm text-red-600 font-medium">Niet op voorraad</p>
												)}
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Order Summary */}
					<div className="lg:col-span-1">
						<div className="bg-white rounded-2xl shadow-soft p-6 sticky top-4 border border-gray-100">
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
										className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
									/>
									<button
										onClick={applyPromoCode}
										className="bg-gray-900 text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
									>
										<Tag className="w-4 h-4" />
									</button>
								</div>
								{appliedPromo && (
									<div className="mt-2 flex items-center justify-between bg-green-50 p-3 rounded-lg border border-green-200">
										<span className="text-sm text-green-700">{appliedPromo.description}</span>
										<button onClick={removePromoCode} className="text-green-600 hover:text-green-800 transition-colors">
											<Trash2 className="w-4 h-4" />
										</button>
									</div>
								)}
							</div>

							{/* Price Breakdown */}
							<div className="space-y-4 mb-6">
								<div className="flex justify-between text-gray-600">
									<span>Subtotaal</span>
									<span className="font-semibold text-gray-900">€{subtotal.toFixed(2)}</span>
								</div>

								{savings > 0 && (
									<div className="flex justify-between text-green-600">
										<span>Besparing</span>
										<span>-€{savings.toFixed(2)}</span>
									</div>
								)}

								{appliedPromo && discount > 0 && (
									<div className="flex justify-between text-green-600">
										<span>Promocode korting</span>
										<span>-€{discount.toFixed(2)}</span>
									</div>
								)}

								<div className="flex justify-between text-gray-600">
									<span className="flex items-center">
										<Truck className="w-4 h-4 mr-1" />
										Verzendkosten
									</span>
									<span className="font-semibold text-gray-900">{shippingCost === 0 ? "Gratis" : `€${shippingCost.toFixed(2)}`}</span>
								</div>

								{subtotal < 25 && shippingCost > 0 && (
									<p className="text-sm text-gray-500 bg-gray-50 p-2 rounded-lg">
										Voeg €{(25 - subtotal).toFixed(2)} toe voor gratis verzending
									</p>
								)}
							</div>

							<div className="border-t border-gray-200 pt-4 mb-6">
								<div className="flex justify-between items-center">
									<span className="text-lg font-bold text-gray-900">Totaal</span>
									<span className="text-2xl font-bold text-blue-600">€{total.toFixed(2)}</span>
								</div>
							</div>

							{/* Checkout Button */}
							<button
								onClick={() => router.push("/checkout")}
								className="w-full btn btn-primary py-4 text-lg shadow-soft hover:shadow-lg transition-all duration-300 flex items-center justify-center"
							>
								Naar Checkout
								<ArrowRight className="ml-2 w-5 h-5" />
							</button>

							{/* Security Badge */}
							<div className="mt-4 text-center">
								<p className="text-xs text-gray-500 flex items-center justify-center">
									<Shield className="w-4 h-4 mr-1" />
									Veilig betalen met SSL encryptie
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
