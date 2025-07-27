"use client"

import { useState } from "react"
import { Star, Heart, Minus, Plus, Truck, Shield, ArrowLeft, Check } from "lucide-react"
import { useCart } from "@/context/cart-context"

export default function ProductDetail() {
	const [selectedImage, setSelectedImage] = useState(0)
	const [quantity, setQuantity] = useState(1)
	const [activeTab, setActiveTab] = useState("description")
	const [isWishlisted, setIsWishlisted] = useState(false)
	const { addToCart } = useCart()

	const product = {
		id: 1,
		name: "Paracetamol 500mg",
		brand: "Panadol",
		price: 4.99,
		originalPrice: 6.99,
		rating: 4.8,
		reviews: 124,
		inStock: true,
		maxQuantity: 10,
		stockCount: 25,
		sku: "PAR-500-20",
		images: [
			"/placeholder.svg?height=500&width=500&text=Paracetamol+Front",
			"/placeholder.svg?height=500&width=500&text=Paracetamol+Back",
			"/placeholder.svg?height=500&width=500&text=Paracetamol+Side",
		],
		description:
			"Paracetamol 500mg tabletten voor de behandeling van pijn en koorts. Geschikt voor volwassenen en kinderen vanaf 12 jaar.",
		ingredients:
			"Werkzame stof: Paracetamol 500mg per tablet. Hulpstoffen: Maïszetmeel, Povidon, Stearinezuur, Magnesiumstearaat.",
		dosage:
			"Volwassenen en kinderen vanaf 12 jaar: 1-2 tabletten, maximaal 4 keer per dag. Maximaal 8 tabletten per 24 uur.",
		warnings: "Niet gebruiken bij overgevoeligheid voor paracetamol. Raadpleeg een arts bij langdurig gebruik.",
		features: [
			"Snel werkend tegen pijn en koorts",
			"Geschikt voor dagelijks gebruik",
			"Milde werking op de maag",
			"Zonder recept verkrijgbaar",
		],
	}

	const relatedProducts = [
		{
			id: 2,
			name: "Ibuprofen 400mg",
			brand: "Advil",
			price: 7.49,
			image: "/placeholder.svg?height=200&width=200&text=Ibuprofen",
			rating: 4.7,
		},
		{
			id: 3,
			name: "Aspirine 500mg",
			brand: "Bayer",
			price: 5.99,
			image: "/placeholder.svg?height=200&width=200&text=Aspirine",
			rating: 4.5,
		},
		{
			id: 4,
			name: "Paracetamol 1000mg",
			brand: "Panadol",
			price: 6.99,
			image: "/placeholder.svg?height=200&width=200&text=Paracetamol+1000",
			rating: 4.6,
		},
	]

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

	const handleAddToCart = () => {
		addToCart(product, quantity)
		alert(`${quantity}x ${product.name} toegevoegd aan winkelwagen`)
	}

	const toggleWishlist = () => {
		setIsWishlisted(!isWishlisted)
	}

	return (
		<section className="py-8 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Breadcrumb */}
				<nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
					<a href="#" className="hover:text-green-600">
						Home
					</a>
					<span>/</span>
					<a href="#" className="hover:text-green-600">
						Medicijnen
					</a>
					<span>/</span>
					<a href="#" className="hover:text-green-600">
						Pijnstillers
					</a>
					<span>/</span>
					<span className="text-gray-900">{product.name}</span>
				</nav>

				{/* Back Button */}
				<button className="flex items-center text-green-600 hover:text-green-700 font-medium mb-8">
					<ArrowLeft className="w-4 h-4 mr-2" />
					Terug naar producten
				</button>

				<div className="grid lg:grid-cols-2 gap-12">
					{/* Product Images */}
					<div>
						{/* Main Image */}
						<div className="bg-gray-50 rounded-2xl p-8 mb-4">
							<img
								src={product.images[selectedImage] || "/placeholder.svg"}
								alt={product.name}
								className="w-full h-96 object-cover rounded-lg"
							/>
						</div>

						{/* Thumbnail Images */}
						<div className="flex space-x-4">
							{product.images.map((image, index) => (
								<button
									key={index}
									onClick={() => setSelectedImage(index)}
									className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === index ? "border-green-500" : "border-gray-200"
										}`}
								>
									<img
										src={image || "/placeholder.svg"}
										alt={`${product.name} ${index + 1}`}
										className="w-full h-full object-cover"
									/>
								</button>
							))}
						</div>
					</div>

					{/* Product Info */}
					<div>
						{/* Brand & Name */}
						<div className="mb-4">

							<h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

						</div>



						{/* Price */}
						<div className="flex items-center space-x-4 mb-6">
							<span className="text-3xl font-bold text-gray-900">€{product.price}</span>
							{product.originalPrice && (
								<span className="text-xl text-gray-500 line-through">€{product.originalPrice}</span>
							)}
							{product.originalPrice && (
								<span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
									-{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
								</span>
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
							<div className="flex items-center border border-gray-300 rounded-lg">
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

							<button
								onClick={handleAddToCart}
								disabled={!product.inStock}
								className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
							>
								<Star className="w-5 h-5 mr-2" />
								In Winkelwagen
							</button>

							<button
								onClick={toggleWishlist}
								className={`p-3 rounded-lg border transition-colors ${isWishlisted
									? "bg-red-50 border-red-200 text-red-600"
									: "border-gray-300 text-gray-600 hover:border-red-300 hover:text-red-600"
									}`}
							>
								<Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
							</button>
						</div>

						{/* Trust Badges */}
						<div className="grid grid-cols-2 gap-4 mb-8">
							<div className="flex items-center space-x-2 text-sm text-gray-600">
								<Truck className="w-4 h-4 text-green-600" />
								<span>Gratis verzending vanaf €25</span>
							</div>
							<div className="flex items-center space-x-2 text-sm text-gray-600">
								<Shield className="w-4 h-4 text-green-600" />
								<span>Veilig & betrouwbaar</span>
							</div>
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
									{tab === "ingredients" && "Ingrediënten"}
									{tab === "dosage" && "Dosering"}
									{tab === "reviews" && "Beoordelingen"}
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
								<img
									src={relatedProduct.image || "/placeholder.svg"}
									alt={relatedProduct.name}
									className="w-full h-32 object-cover rounded-lg mb-4"
								/>
								<h3 className="font-semibold text-gray-900 mb-1">{relatedProduct.name}</h3>
								<div className="flex items-center justify-between">
									<span className="font-bold text-gray-900">€{relatedProduct.price}</span>

								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
