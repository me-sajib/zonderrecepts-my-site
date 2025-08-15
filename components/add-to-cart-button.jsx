"use client"

import { useState } from "react"
import { ShoppingCart, Plus, Minus } from "lucide-react"
import { useCart } from "../context/cart-context"
import { getProductPrice } from "../data/products"

export default function AddToCartButton({ product, className = "" }) {
	const { cart, addToCart, updateQuantity } = useCart()
	const [quantity, setQuantity] = useState(1)

	// Check if product is already in cart
	const cartItem = cart.find((item) => item.id === product.id)
	const currentQuantity = cartItem ? cartItem.quantity : 0

	// Get price based on selected quantity
	const currentPrice = getProductPrice(product, quantity)

	const handleAddToCart = () => {
		addToCart(product, quantity)
		setQuantity(1) // Reset quantity after adding
	}

	const handleQuantityChange = (newQuantity) => {
		if (newQuantity >= 1 && newQuantity <= (product.maxQuantity || 30)) {
			setQuantity(newQuantity)
		}
	}

	const handleUpdateCart = (newQuantity) => {
		if (newQuantity <= 0) {
			updateQuantity(product.id, 0)
		} else if (newQuantity <= (product.maxQuantity || 30)) {
			updateQuantity(product.id, newQuantity)
		}
	}

	if (currentQuantity > 0) {
		const cartPrice = getProductPrice(product, currentQuantity)
		return (
			<div
				className={`flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-2 ${className}`}
			>
				<button
					onClick={() => handleUpdateCart(currentQuantity - 1)}
					className="w-7 h-7 flex items-center justify-center bg-white text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 transition-colors"
				>
					<Minus className="w-3 h-3" />
				</button>

				<div className="text-center px-2">
					<div className="font-medium text-green-500 text-sm">{currentQuantity}</div>
					<div className="text-xs text-green-400">€{cartPrice.toFixed(2)}</div>
				</div>

				<button
					onClick={() => handleUpdateCart(currentQuantity + 1)}
					className="w-7 h-7 flex items-center justify-center bg-white text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={currentQuantity >= (product.maxQuantity || 30)}
				>
					<Plus className="w-3 h-3" />
				</button>
			</div>
		)
	}

	return (
		<div className="space-y-3">
			{/* Quantity Selector */}
			<div className="flex items-center justify-between">
				<span className="text-sm text-gray-600 font-medium">Aantal:</span>
				<div className="flex items-center space-x-2">
					<button
						onClick={() => handleQuantityChange(quantity - 1)}
						className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						disabled={quantity <= 1}
					>
						<Minus className="w-3 h-3" />
					</button>
					<span className="w-8 text-center font-medium text-gray-900 text-sm">{quantity}</span>
					<button
						onClick={() => handleQuantityChange(quantity + 1)}
						className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						disabled={quantity >= (product.maxQuantity || 30)}
					>
						<Plus className="w-3 h-3" />
					</button>
				</div>
			</div>

			{/* Price Display */}
			<div className="text-center">
				<span className="text-lg font-bold text-gray-900">€{currentPrice.toFixed(2)}</span>
				<span className="text-sm text-gray-500 ml-1">per stuk</span>
				{quantity >= 3 && product.pricing && (
					<div className="text-xs text-green-600 font-medium mt-1">
						Bespaar €{((product.pricing.quantity1 - currentPrice) * quantity).toFixed(2)}!
					</div>
				)}
			</div>

			{/* Bulk Pricing Info */}
			{product.pricing && (
				<div className="text-xs text-gray-600 space-y-1 bg-gray-50 p-2 rounded-lg">
					<div className="flex justify-between">
						<span>1x:</span>
						<span>€{product.pricing.quantity1.toFixed(2)}</span>
					</div>
					{product.pricing.quantity3 && (
						<div className="flex justify-between">
							<span>3x:</span>
							<span className="text-blue-600 font-medium">€{product.pricing.quantity3.toFixed(2)} per stuk</span>
						</div>
					)}
					{product.pricing.quantity10 && (
						<div className="flex justify-between">
							<span>10x:</span>
							<span className="text-blue-600 font-medium">€{product.pricing.quantity10.toFixed(2)} per stuk</span>
						</div>
					)}
				</div>
			)}

			{/* Add to Cart Button */}
			<button
				onClick={handleAddToCart}
				disabled={!product.inStock}
				className={`w-full flex items-center justify-center py-2.5 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${product.inStock
					? "bg-gray-900 text-white hover:bg-gray-800 hover:shadow-md"
					: "bg-gray-100 text-gray-400 cursor-not-allowed"
					} ${className}`}
			>
				<ShoppingCart className="w-4 h-4 mr-2" />
				{product.inStock ? "Toevoegen" : "Uitverkocht"}
			</button>
		</div>
	)
}
