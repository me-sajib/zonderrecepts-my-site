"use client"

import { useState } from "react"
import ProductCard from "./product-cart"
import { products } from "@/data/products"
import Link from "next/link"

export default function FeaturedProducts() {


	return (
		<section className="py-12 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-12">
					<h2 className="text-3xl font-bold text-gray-900">Aanbevolen Producten</h2>
					<p className="mt-4 text-lg text-gray-600">Ontdek onze meest populaire producten</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
					{products?.slice(1, 5).map((product) => (
						<ProductCard key={product.id} product={product} />
					))}
				</div>

				<div className="mt-12 text-center">
					<Link href={"/medicijnen"} className="bg-white border border-green-600 text-green-600 hover:bg-green-50 px-8 py-3 rounded-lg font-semibold transition-colors">
						Alle Producten Bekijken
					</Link>
				</div>
			</div>
		</section>
	)
}
