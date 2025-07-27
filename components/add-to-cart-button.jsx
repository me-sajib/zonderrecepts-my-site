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
				className={`flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-2 ${className}`}
			>
				<button
					onClick={() => handleUpdateCart(currentQuantity - 1)}
					className="w-8 h-8 flex items-center justify-center bg-green-600 text-white rounded-full hover:bg-green-700"
				>
					<Minus className="w-4 h-4" />
				</button>

				<div className="text-center">
					<div className="font-semibold text-black">{currentQuantity}</div>
					<div className="text-xs text-green-600">€{cartPrice.toFixed(2)}/st</div>
				</div>

				<button
					onClick={() => handleUpdateCart(currentQuantity + 1)}
					className="w-8 h-8 flex items-center justify-center bg-green-600 text-white rounded-full hover:bg-green-700"
					disabled={currentQuantity >= (product.maxQuantity || 30)}
				>
					<Plus className="w-4 h-4" />
				</button>
			</div>
		)
	}

	return (
		<div className="space-y-2">
			{/* Quantity Selector */}
			<div className="flex items-center justify-between">
				{/* <span className="text-sm text-gray-600">Aantal:</span> */}
				<div className="flex items-center space-x-2">
					<button
						onClick={() => handleQuantityChange(quantity - 1)}
						className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded text-gray-600 hover:bg-gray-50"
						disabled={quantity <= 1}
					>
						<Minus className="w-3 h-3" />
					</button>
					<span className="w-8 text-center font-medium text-black">{quantity}</span>
					<button
						onClick={() => handleQuantityChange(quantity + 1)}
						className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded text-gray-600 hover:bg-gray-50"
						disabled={quantity >= (product.maxQuantity || 30)}
					>
						<Plus className="w-3 h-3" />
					</button>
				</div>
			</div>

			{/* Price Display */}
			<div className="text-center">
				<span className="text-lg font-bold text-green-600">€{currentPrice.toFixed(2)}</span>
				<span className="text-sm text-gray-500 ml-1">per stuk</span>
				{quantity >= 3 && product.pricing && (
					<div className="text-xs text-green-600">
						Bespaar €{((product.pricing.quantity1 - currentPrice) * quantity).toFixed(2)}!
					</div>
				)}
			</div>

			{/* Bulk Pricing Info */}
			{product.pricing && (
				<div className="text-xs text-gray-500 space-y-1">
					<div>1x: €{product.pricing.quantity1.toFixed(2)}</div>
					{product.pricing.quantity3 && <div>3x: €{product.pricing.quantity3.toFixed(2)} per stuk</div>}
					{product.pricing.quantity10 && <div>10x: €{product.pricing.quantity10.toFixed(2)} per stuk</div>}
				</div>
			)}

			{/* Add to Cart Button */}
			<button
				onClick={handleAddToCart}
				disabled={!product.inStock}
				className={`w-full flex items-center justify-center py-2 rounded-lg font-semibold transition-colors ${product.inStock
					? "bg-green-600 text-white hover:bg-green-700"
					: "bg-gray-200 text-gray-500 cursor-not-allowed"
					} ${className}`}
			>
				<ShoppingCart className="w-4 h-4 mr-2" />
				{product.inStock ? "In Winkelwagen" : "Uitverkocht"}
			</button>
		</div>
	)
}
