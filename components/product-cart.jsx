"use client"

import { Star, ShoppingCart, Eye, CheckCircle } from "lucide-react"
import AddToCartButton from "./add-to-cart-button"
import { getProductPrice } from "@/data/products"
import Link from "next/link"

export default function ProductCard({ product }) {
	// Get price for quantity 1 as default display price
	const displayPrice = getProductPrice(product, 1)
	const bulkPrice = getProductPrice(product, 10)
	const showBulkDiscount = bulkPrice < displayPrice

	return (
		<div className="bg-white rounded-xl shadow-soft border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden h-full">
			<div className="relative">
				<Link href={`/medicijnen/${product?.id}`} className="block">
					<img
						src={product.image || "/placeholder.svg"}
						alt={product.name}
						className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
					/>
				</Link>
				{showBulkDiscount && (
					<div className="absolute top-3 right-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-soft">
						Bulk korting
					</div>
				)}
			</div>

			<div className="p-6 space-y-4">
				<div>
					<Link href={`/medicijnen/${product?.id}`} className="block">
						<h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-lg hover:text-blue-600 transition-colors cursor-pointer">
							{product.name}
						</h3>
					</Link>
					<p className="text-sm text-gray-600">{product.quantityUnit}</p>
				</div>

				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<span className="text-2xl font-bold text-blue-600">€{displayPrice.toFixed(2)}</span>
						{product.inStock ? (
							<span className="text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full flex items-center">
								<CheckCircle className="w-3 h-3 mr-1" />
								Op voorraad
							</span>
						) : (
							<span className="text-sm text-red-600 font-medium bg-red-50 px-3 py-1 rounded-full">
								Niet op voorraad
							</span>
						)}
					</div>

					{/* Bulk pricing display */}
					{product.prices && (
						<div className="text-sm text-gray-600 space-y-1 bg-gray-50 p-3 rounded-lg">
							<div className="flex justify-between">
								<span>3+ stuks:</span>
								<span className="font-medium">€{product.prices[3].toFixed(2)}</span>
							</div>
							<div className="flex justify-between">
								<span>10+ stuks:</span>
								<span className="font-medium text-blue-600">€{product.prices[10].toFixed(2)}</span>
							</div>
						</div>
					)}
				</div>

				{/* Add to Cart Button */}
				<AddToCartButton
					product={product}
					className="w-full btn btn-primary py-3 text-sm"
				/>
			</div>
		</div>
	)
}
