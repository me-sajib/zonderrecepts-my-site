"use client"

import { Star } from "lucide-react"
import AddToCartButton from "./add-to-cart-button"
import { getProductPrice } from "@/data/products"

export default function ProductCard({ product }) {
	// Get price for quantity 1 as default display price
	const displayPrice = getProductPrice(product, 1)
	const bulkPrice = getProductPrice(product, 10)
	const showBulkDiscount = bulkPrice < displayPrice

	return (
		<div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
			<div className="relative">
				<a href={`/medicijnen/${product?.id}`} className="block">
					<img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-48 object-cover" />
				</a>
				{showBulkDiscount && (
					<div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
						Bulk korting
					</div>
				)}
			</div>

			<div className="p-4">
				<h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
				<p className="text-xs text-gray-500 mb-2">{product.quantityUnit}</p>

				<div className="mb-3">
					<div className="flex items-center justify-between">
						<span className="font-bold text-gray-900">€{displayPrice.toFixed(2)}</span>
						{product.inStock ? (
							<span className="text-xs text-green-600">Op voorraad</span>
						) : (
							<span className="text-xs text-red-600">Niet op voorraad</span>
						)}
					</div>

					{/* Bulk pricing display */}
					{product.prices && (
						<div className="text-xs text-gray-500 mt-1">
							<div>3+ stuks: €{product.prices[3].toFixed(2)}</div>
							<div>10+ stuks: €{product.prices[10].toFixed(2)}</div>
						</div>
					)}
				</div>

				<AddToCartButton product={product} className="w-full py-2 text-sm rounded-lg" />
			</div>
		</div>
	)
}
