"use client"

import { useState, useEffect } from "react"
import { Search, X, Star, ShoppingCart, Heart, SlidersHorizontal, Grid, List } from "lucide-react"
import { products } from "@/data/products"

export default function ProductSearch() {
	const [searchQuery, setSearchQuery] = useState("")
	const [showFilters, setShowFilters] = useState(false)
	const [viewMode, setViewMode] = useState("grid") // 'grid' or 'list'
	const [sortBy, setSortBy] = useState("relevance")
	const [filters, setFilters] = useState({
		category: [],
		brand: [],
		priceRange: [0, 100],
		rating: 0,
		inStock: false,
	})



	const categories = ["Pijnstillers", "Vitamines", "Supplementen", "Verkoudheid", "Verzorging", "Baby & Kind"]
	const brands = ["Panadol", "Vitakruid", "Advil", "Nordic Naturals", "Robitussin", "Solgar"]

	const [filteredProducts, setFilteredProducts] = useState(products)

	useEffect(() => {
		let filtered = products

		// Search filter
		if (searchQuery) {
			filtered = filtered.filter(
				(product) =>
					product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
					product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
					product.category.toLowerCase().includes(searchQuery.toLowerCase()),
			)
		}

		// Category filter
		if (filters.category.length > 0) {
			filtered = filtered.filter((product) => filters.category.includes(product.category))
		}

		// Brand filter
		if (filters.brand.length > 0) {
			filtered = filtered.filter((product) => filters.brand.includes(product.brand))
		}

		// Price range filter
		filtered = filtered.filter(
			(product) => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1],
		)

		// Rating filter
		if (filters.rating > 0) {
			filtered = filtered.filter((product) => product.rating >= filters.rating)
		}

		// Stock filter
		if (filters.inStock) {
			filtered = filtered.filter((product) => product.inStock)
		}

		// Sort products
		switch (sortBy) {
			case "price-low":
				filtered.sort((a, b) => a.price - b.price)
				break
			case "price-high":
				filtered.sort((a, b) => b.price - a.price)
				break
			case "rating":
				filtered.sort((a, b) => b.rating - a.rating)
				break
			case "name":
				filtered.sort((a, b) => a.name.localeCompare(b.name))
				break
			default:
				// relevance - keep original order
				break
		}

		setFilteredProducts(filtered)
	}, [searchQuery, filters, sortBy, products])

	const handleFilterChange = (filterType, value) => {
		setFilters((prev) => {
			if (filterType === "category" || filterType === "brand") {
				const currentValues = prev[filterType]
				const newValues = currentValues.includes(value)
					? currentValues.filter((v) => v !== value)
					: [...currentValues, value]
				return { ...prev, [filterType]: newValues }
			}
			return { ...prev, [filterType]: value }
		})
	}

	const clearFilters = () => {
		setFilters({
			category: [],
			brand: [],
			priceRange: [0, 100],
			rating: 0,
			inStock: false,
		})
		setSearchQuery("")
	}

	const ProductCard = ({ product }) => (
		<div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
			<div className="relative p-4">
				<img
					src={product.image || "/placeholder.svg"}
					alt={product.name}
					className="w-full h-48 object-cover rounded-lg"
				/>
				{!product.inStock && (
					<div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center rounded-lg">
						<span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Uitverkocht</span>
					</div>
				)}
				<button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
					<Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
				</button>
			</div>

			<div className="p-4">
				<div className="text-sm text-green-600 font-medium mb-1">{product.brand}</div>
				<h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
				<p className="text-sm text-gray-600 mb-3">{product.description}</p>

				<div className="flex items-center mb-3">
					<div className="flex items-center">
						{[...Array(5)].map((_, i) => (
							<Star
								key={i}
								className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
									}`}
							/>
						))}
					</div>
					<span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
				</div>

				<div className="flex items-center justify-between mb-4">
					<div className="flex items-center space-x-2">
						<span className="text-xl font-bold text-gray-900">€{product.price}</span>
						{product.originalPrice && (
							<span className="text-sm text-gray-500 line-through">€{product.originalPrice}</span>
						)}
					</div>
					{product.originalPrice && (
						<span className="text-sm font-semibold text-red-600">
							-{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
						</span>
					)}
				</div>

				<button
					disabled={!product.inStock}
					className={`w-full py-2 rounded-lg font-semibold transition-colors flex items-center justify-center ${product.inStock
						? "bg-green-600 text-white hover:bg-green-700"
						: "bg-gray-200 text-gray-500 cursor-not-allowed"
						}`}
				>
					<ShoppingCart className="w-4 h-4 mr-2" />
					{product.inStock ? "In Winkelwagen" : "Uitverkocht"}
				</button>
			</div>
		</div>
	)

	const ProductListItem = ({ product }) => (
		<div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6">
			<div className="flex items-center space-x-6">
				<img
					src={product.image || "/placeholder.svg"}
					alt={product.name}
					className="w-24 h-24 object-cover rounded-lg"
				/>

				<div className="flex-1">
					<div className="flex items-start justify-between">
						<div>
							<div className="text-sm text-green-600 font-medium mb-1">{product.brand}</div>
							<h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
							<p className="text-gray-600 mb-3">{product.description}</p>

							<div className="flex items-center mb-2">
								<div className="flex items-center">
									{[...Array(5)].map((_, i) => (
										<Star
											key={i}
											className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
												}`}
										/>
									))}
								</div>
								<span className="text-sm text-gray-600 ml-2">({product.reviews} beoordelingen)</span>
							</div>
						</div>

						<div className="text-right">
							<div className="flex items-center space-x-2 mb-2">
								<span className="text-2xl font-bold text-gray-900">€{product.price}</span>
								{product.originalPrice && (
									<span className="text-lg text-gray-500 line-through">€{product.originalPrice}</span>
								)}
							</div>
							{product.originalPrice && (
								<span className="text-sm font-semibold text-red-600">
									-{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
								</span>
							)}
						</div>
					</div>
				</div>

				<div className="flex flex-col space-y-2">
					<button className="p-2 border border-gray-300 rounded-lg hover:border-red-300 hover:text-red-500 transition-colors">
						<Heart className="w-5 h-5" />
					</button>
					<button
						disabled={!product.inStock}
						className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center ${product.inStock
							? "bg-green-600 text-white hover:bg-green-700"
							: "bg-gray-200 text-gray-500 cursor-not-allowed"
							}`}
					>
						<ShoppingCart className="w-4 h-4 mr-2" />
						{product.inStock ? "In Winkelwagen" : "Uitverkocht"}
					</button>
				</div>
			</div>
		</div>
	)

	return (
		<section className="py-8 bg-gray-50 min-h-screen">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Search Header */}
				<div className="mb-8">
					<div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
						{/* Search Bar */}
						<div className="relative flex-1 max-w-2xl">
							<Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
							<input
								type="text"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="Zoek medicijnen, vitamines, verzorging..."
								className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
							{searchQuery && (
								<button
									onClick={() => setSearchQuery("")}
									className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									<X className="w-5 h-5" />
								</button>
							)}
						</div>

						{/* View Controls */}
						<div className="flex items-center space-x-4">
							<div className="flex items-center border border-gray-300 rounded-lg">
								<button
									onClick={() => setViewMode("grid")}
									className={`p-2 ${viewMode === "grid" ? "bg-green-600 text-white" : "text-gray-600"}`}
								>
									<Grid className="w-5 h-5" />
								</button>
								<button
									onClick={() => setViewMode("list")}
									className={`p-2 ${viewMode === "list" ? "bg-green-600 text-white" : "text-gray-600"}`}
								>
									<List className="w-5 h-5" />
								</button>
							</div>

							<select
								value={sortBy}
								onChange={(e) => setSortBy(e.target.value)}
								className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							>
								<option value="relevance">Relevantie</option>
								<option value="price-low">Prijs: Laag naar Hoog</option>
								<option value="price-high">Prijs: Hoog naar Laag</option>
								<option value="rating">Beoordeling</option>
								<option value="name">Naam A-Z</option>
							</select>

							<button
								onClick={() => setShowFilters(!showFilters)}
								className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
							>
								<SlidersHorizontal className="w-5 h-5 mr-2" />
								Filters
							</button>
						</div>
					</div>

					{/* Results Info */}
					<div className="mt-4 flex items-center justify-between">
						<p className="text-gray-600">
							{filteredProducts.length} van {products.length} producten
							{searchQuery && (
								<span>
									{" "}
									voor "<strong>{searchQuery}</strong>"
								</span>
							)}
						</p>
						{(filters.category.length > 0 ||
							filters.brand.length > 0 ||
							filters.rating > 0 ||
							filters.inStock ||
							searchQuery) && (
								<button
									onClick={clearFilters}
									className="text-green-600 hover:text-green-700 font-medium flex items-center"
								>
									<X className="w-4 h-4 mr-1" />
									Wis alle filters
								</button>
							)}
					</div>
				</div>

				<div className="flex gap-8">
					{/* Filters Sidebar */}
					{showFilters && (
						<div className="w-80 bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-4">
							<div className="flex items-center justify-between mb-6">
								<h3 className="text-lg font-bold text-gray-900">Filters</h3>
								<button onClick={() => setShowFilters(false)} className="lg:hidden">
									<X className="w-5 h-5" />
								</button>
							</div>

							{/* Category Filter */}
							<div className="mb-6">
								<h4 className="font-semibold text-gray-900 mb-3">Categorie</h4>
								<div className="space-y-2">
									{categories.map((category) => (
										<label key={category} className="flex items-center">
											<input
												type="checkbox"
												checked={filters.category.includes(category)}
												onChange={() => handleFilterChange("category", category)}
												className="text-green-600 rounded"
											/>
											<span className="ml-3 text-gray-700">{category}</span>
										</label>
									))}
								</div>
							</div>

							{/* Brand Filter */}
							<div className="mb-6">
								<h4 className="font-semibold text-gray-900 mb-3">Merk</h4>
								<div className="space-y-2">
									{brands.map((brand) => (
										<label key={brand} className="flex items-center">
											<input
												type="checkbox"
												checked={filters.brand.includes(brand)}
												onChange={() => handleFilterChange("brand", brand)}
												className="text-green-600 rounded"
											/>
											<span className="ml-3 text-gray-700">{brand}</span>
										</label>
									))}
								</div>
							</div>

							{/* Price Range */}
							<div className="mb-6">
								<h4 className="font-semibold text-gray-900 mb-3">Prijsbereik</h4>
								<div className="space-y-3">
									<input
										type="range"
										min="0"
										max="100"
										value={filters.priceRange[1]}
										onChange={(e) => handleFilterChange("priceRange", [0, Number.parseInt(e.target.value)])}
										className="w-full"
									/>
									<div className="flex justify-between text-sm text-gray-600">
										<span>€0</span>
										<span>€{filters.priceRange[1]}</span>
									</div>
								</div>
							</div>

							{/* Stock Filter */}
							<div className="mb-6">
								<label className="flex items-center">
									<input
										type="checkbox"
										checked={filters.inStock}
										onChange={(e) => handleFilterChange("inStock", e.target.checked)}
										className="text-green-600 rounded"
									/>
									<span className="ml-3 text-gray-700">Alleen op voorraad</span>
								</label>
							</div>
						</div>
					)}

					{/* Products Grid/List */}
					<div className="flex-1">
						{filteredProducts.length === 0 ? (
							<div className="text-center py-12">
								<div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<Search className="w-12 h-12 text-gray-400" />
								</div>
								<h3 className="text-xl font-semibold text-gray-900 mb-2">Geen producten gevonden</h3>
								<p className="text-gray-600 mb-4">Probeer uw zoekopdracht aan te passen of filters te wijzigen</p>
								<button
									onClick={clearFilters}
									className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
								>
									Wis alle filters
								</button>
							</div>
						) : (
							<div className={viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
								{filteredProducts.map((product) =>
									viewMode === "grid" ? (
										<ProductCard key={product.id} product={product} />
									) : (
										<ProductListItem key={product.id} product={product} />
									),
								)}
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	)
}
