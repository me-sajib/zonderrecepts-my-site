"use client"

import { useState } from "react"
import { Star, ShoppingCart, Heart, Minus, Plus, Truck, Shield, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { products } from "@/data/products"
import Image from "next/image"
import AddToCartButton from "@/components/add-to-cart-button"

export default function ProductDetail() {
	// get param from URL and get the product data based on that
	const { id } = useParams();
	const [quantity, setQuantity] = useState(1)
	const [activeTab, setActiveTab] = useState("description")
	const [isWishlisted, setIsWishlisted] = useState(false)

	// Mock product data
	const product = products.find((p) => p.id === parseInt(id)) || []
	const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 4)

	const reviews = [
		{
			id: 1,
			name: "Maria van der Berg",
			rating: 5,
			date: "2 weken geleden",
			comment: "Werkt snel en effectief tegen hoofdpijn. Altijd in huis!",
		},
		{
			id: 2,
			name: "Jan Pietersen",
			rating: 4,
			date: "1 maand geleden",
			comment: "Goede kwaliteit, snelle levering. Tevreden met de aankoop.",
		},
		{
			id: 3,
			name: "Lisa de Vries",
			rating: 5,
			date: "2 maanden geleden",
			comment: "Betrouwbaar merk, gebruik ik al jaren. Aanrader!",
		},
	]

	const addToCart = () => {
		// Add to cart logic here
		alert(`${quantity}x ${product.name} toegevoegd aan winkelwagen`)
	}

	const toggleWishlist = () => {
		setIsWishlisted(!isWishlisted)
	}

	return (
		<section className="py-8 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Back Button */}
				<Link href={"/"} className="flex items-center text-green-600 hover:text-green-700 font-medium mb-8">
					<ArrowLeft className="w-4 h-4 mr-2" />
					Terug naar producten
				</Link>

				<div className="grid lg:grid-cols-2 gap-12">
					{/* Product Images */}
					<div>
						{/* Main Image */}
						<div className="bg-gray-50 rounded-2xl p-8 mb-4">
							<Image
								src={product.image || "/placeholder.svg"}
								alt={product.name}
								className="w-full h-96 object-cover rounded-lg"
								width={500}
								height={500}
							/>
						</div>

					</div>

					{/* Product Info */}
					<div>
						{/* Brand & Name */}
						<div className="mb-4">

							<h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
							<p className="text-gray-600 text-sm">SKU: {product.sku}</p>
						</div>



						{/* Price */}
						<div className="flex items-center space-x-4 mb-6">
							<span className="text-3xl font-bold text-gray-900">€{product.price}</span>
							{/* Bulk pricing display */}
							{product.prices && (
								<div className="text-xs text-gray-500 mt-1">
									<div>3+ stuks: €{product.prices[3].toFixed(2)}</div>
									<div>10+ stuks: €{product.prices[10].toFixed(2)}</div>
								</div>
							)}
						</div>

						{/* Features */}
						<div className="mb-6">
							<ul className="space-y-2">
								{product.features.map((feature, index) => (
									<li key={index} className="flex items-center text-gray-700">
										<Check className="w-4 h-4 text-green-600 mr-2" />
										{feature}
									</li>
								))}
							</ul>
						</div>

						{/* Stock Status */}
						<div className="mb-6">
							{product.inStock ? (
								<div className="flex items-center text-green-600">
									<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
									<span>Op voorraad ({product.stockCount} stuks beschikbaar)</span>
								</div>
							) : (
								<div className="flex items-center text-red-600">
									<div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
									<span>Niet op voorraad</span>
								</div>
							)}
						</div>

						{/* Quantity & Add to Cart */}
						<div className="flex items-center space-x-4 mb-8">
							<div className="flex items-center border border-gray-300 rounded-lg text-black">
								<button
									onClick={() => setQuantity(Math.max(1, quantity - 1))}
									className="p-3 hover:bg-gray-50"
									disabled={quantity <= 1}
								>
									<Minus className="w-4 h-4" />
								</button>
								<span className="px-4 py-3 font-semibold">{quantity}</span>
								<button
									onClick={() => setQuantity(Math.min(product.maxQuantity, quantity + 1))}
									className="p-3 hover:bg-gray-50"
									disabled={quantity >= product.maxQuantity}
								>
									<Plus className="w-4 h-4" />
								</button>
							</div>


							<AddToCartButton product={product} className="w-full py-2 text-sm" />

						</div>
					</div>
				</div>

				{/* Product Details Tabs */}
				<div className="mt-16">
					<div className="border-b border-gray-200">
						<nav className="flex space-x-8">
							{["description", "ingredients", "dosage", "reviews"].map((tab) => (
								<button
									key={tab}
									onClick={() => setActiveTab(tab)}
									className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab
										? "border-green-500 text-green-600"
										: "border-transparent text-gray-500 hover:text-gray-700"
										}`}
								>
									{tab === "description" && "Beschrijving"}
								</button>
							))}
						</nav>
					</div>

					<div className="py-8">
						{activeTab === "description" && (
							<div className="prose max-w-none">
								<p className="text-gray-700 leading-relaxed">{product.description}</p>
							</div>
						)}

						{activeTab === "ingredients" && (
							<div className="prose max-w-none">
								<p className="text-gray-700 leading-relaxed">{product.ingredients}</p>
							</div>
						)}

						{activeTab === "dosage" && (
							<div className="prose max-w-none">
								<p className="text-gray-700 leading-relaxed mb-4">{product.dosage}</p>
								<div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
									<h4 className="font-semibold text-yellow-800 mb-2">Waarschuwingen</h4>
									<p className="text-yellow-700 text-sm">{product.warnings}</p>
								</div>
							</div>
						)}

						{activeTab === "reviews" && (
							<div>
								<div className="flex items-center justify-between mb-8">
									<h3 className="text-xl font-bold text-gray-900">Klantbeoordelingen</h3>
									<button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
										Schrijf een beoordeling
									</button>
								</div>

								<div className="space-y-6">
									{reviews.map((review) => (
										<div key={review.id} className="border-b border-gray-200 pb-6">
											<div className="flex items-center justify-between mb-2">
												<h4 className="font-semibold text-gray-900">{review.name}</h4>
												<span className="text-sm text-gray-500">{review.date}</span>
											</div>
											<div className="flex items-center mb-2">
												{[...Array(5)].map((_, i) => (
													<Star
														key={i}
														className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
															}`}
													/>
												))}
											</div>
											<p className="text-gray-700">{review.comment}</p>
										</div>
									))}
								</div>
							</div>
						)}
					</div>
				</div>

				{/* Related Products */}
				<div className="mt-16">
					<h2 className="text-2xl font-bold text-gray-900 mb-8">Gerelateerde Producten</h2>
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
						{relatedProducts.map((relatedProduct) => (
							<div
								key={relatedProduct.id}
								className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
							>
								<Image src={relatedProduct.image || "/placeholder.svg"} alt={relatedProduct.name} className="w-full h-48 object-cover rounded-lg mb-4" width={300} height={300} />
								<Link href={`/medicijnen/${relatedProduct.id}`} className="text-green-600 hover:underline mb-2">
									{relatedProduct.name}
								</Link>


								<div className="flex items-center justify-between">
									<span className="font-bold text-gray-900">€{relatedProduct.price}</span>
									{/* Bulk pricing display */}
									{product.prices && (
										<div className="text-xs text-gray-500 mt-1">
											<div>3+ stuks: €{product.prices[3].toFixed(2)}</div>
											<div>10+ stuks: €{product.prices[10].toFixed(2)}</div>
										</div>
									)}

								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
