"use client"

import { useState } from "react"
import ProductCard from "./product-cart"
import { products } from "@/data/products"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function FeaturedProducts() {
	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-16">
				<div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
					Populaire Producten
				</div>
				<h2 className="text-4xl font-bold text-gray-900 mb-4">Aanbevolen Producten</h2>
				<p className="text-xl text-gray-600 max-w-2xl mx-auto">
					Ontdek onze meest populaire en betrouwbare producten, zorgvuldig geselecteerd voor uw gezondheid
				</p>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
				{products?.slice(1, 5).map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>

			<div className="mt-16 text-center">
				<Link
					href={"/medicijnen"}
					className="btn btn-primary px-8 py-4 text-lg shadow-sm hover:shadow-md transition-all duration-300 inline-flex items-center"
				>
					Alle Producten Bekijken
					<ArrowRight className="ml-2 w-5 h-5" />
				</Link>
			</div>
		</div>
	)
}
