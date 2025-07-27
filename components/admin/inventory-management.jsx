"use client"

import { useState } from "react"
import { Plus, Search, Filter, Edit, Trash2, AlertTriangle, Package } from "lucide-react"

export default function InventoryManagement() {
	const [searchQuery, setSearchQuery] = useState("")
	const [filterCategory, setFilterCategory] = useState("all")
	const [showAddModal, setShowAddModal] = useState(false)

	const [products] = useState([
		{
			id: 1,
			name: "Paracetamol 500mg",
			brand: "Panadol",
			category: "Pijnstillers",
			sku: "PAR-500-20",
			stock: 5,
			minStock: 20,
			price: 4.99,
			cost: 2.5,
			status: "low_stock",
			lastUpdated: "2024-01-15",
		},
		{
			id: 2,
			name: "Multivitamine A-Z",
			brand: "Vitakruid",
			category: "Vitamines",
			sku: "VIT-AZ-30",
			stock: 45,
			minStock: 25,
			price: 12.99,
			cost: 8.0,
			status: "in_stock",
			lastUpdated: "2024-01-14",
		},
		{
			id: 3,
			name: "Ibuprofen 400mg",
			brand: "Advil",
			category: "Pijnstillers",
			sku: "IBU-400-24",
			stock: 0,
			minStock: 15,
			price: 7.49,
			cost: 4.2,
			status: "out_of_stock",
			lastUpdated: "2024-01-13",
		},
		{
			id: 4,
			name: "Omega-3 Visolie",
			brand: "Nordic Naturals",
			category: "Supplementen",
			sku: "OME-3-60",
			stock: 32,
			minStock: 10,
			price: 24.99,
			cost: 15.0,
			status: "in_stock",
			lastUpdated: "2024-01-12",
		},
	])

	const categories = ["all", "Pijnstillers", "Vitamines", "Supplementen", "Verkoudheid", "Verzorging"]

	const getStatusColor = (status) => {
		switch (status) {
			case "in_stock":
				return "bg-green-100 text-green-800"
			case "low_stock":
				return "bg-yellow-100 text-yellow-800"
			case "out_of_stock":
				return "bg-red-100 text-red-800"
			default:
				return "bg-gray-100 text-gray-800"
		}
	}

	const getStatusText = (status) => {
		switch (status) {
			case "in_stock":
				return "Op voorraad"
			case "low_stock":
				return "Lage voorraad"
			case "out_of_stock":
				return "Uitverkocht"
			default:
				return "Onbekend"
		}
	}

	const filteredProducts = products.filter((product) => {
		const matchesSearch =
			product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
			product.sku.toLowerCase().includes(searchQuery.toLowerCase())
		const matchesCategory = filterCategory === "all" || product.category === filterCategory
		return matchesSearch && matchesCategory
	})

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
				<div>
					<h2 className="text-2xl font-bold text-gray-900">Voorraad Beheer</h2>
					<p className="text-gray-600">Beheer uw productvoorraad en prijzen</p>
				</div>
				<button
					onClick={() => setShowAddModal(true)}
					className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
				>
					<Plus className="w-4 h-4 mr-2" />
					Product Toevoegen
				</button>
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<Package className="w-8 h-8 text-blue-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Totaal Producten</p>
							<p className="text-xl font-bold text-gray-900">{products.length}</p>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<AlertTriangle className="w-8 h-8 text-yellow-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Lage Voorraad</p>
							<p className="text-xl font-bold text-gray-900">
								{products.filter((p) => p.status === "low_stock").length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<Trash2 className="w-8 h-8 text-red-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Uitverkocht</p>
							<p className="text-xl font-bold text-gray-900">
								{products.filter((p) => p.status === "out_of_stock").length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<Package className="w-8 h-8 text-green-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Totale Waarde</p>
							<p className="text-xl font-bold text-gray-900">
								€{products.reduce((sum, p) => sum + p.stock * p.cost, 0).toFixed(2)}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Filters */}
			<div className="bg-white p-4 rounded-lg border border-gray-200">
				<div className="flex flex-col sm:flex-row gap-4">
					<div className="flex-1">
						<div className="relative">
							<Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
							<input
								type="text"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="Zoek producten..."
								className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
						</div>
					</div>
					<div className="flex items-center space-x-2">
						<Filter className="w-5 h-5 text-gray-400" />
						<select
							value={filterCategory}
							onChange={(e) => setFilterCategory(e.target.value)}
							className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
						>
							{categories.map((category) => (
								<option key={category} value={category}>
									{category === "all" ? "Alle Categorieën" : category}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* Products Table */}
			<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Product
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Voorraad
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Prijs
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Acties
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{filteredProducts.map((product) => (
								<tr key={product.id} className="hover:bg-gray-50">
									<td className="px-6 py-4 whitespace-nowrap">
										<div>
											<div className="text-sm font-medium text-gray-900">{product.name}</div>
											<div className="text-sm text-gray-500">
												{product.brand} • {product.category}
											</div>
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.sku}</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<div className="text-sm text-gray-900">
											{product.stock} stuks
											{product.stock <= product.minStock && (
												<AlertTriangle className="w-4 h-4 text-yellow-500 inline ml-1" />
											)}
										</div>
										<div className="text-xs text-gray-500">Min: {product.minStock}</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<div className="text-sm text-gray-900">€{product.price}</div>
										<div className="text-xs text-gray-500">Kostprijs: €{product.cost}</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<span
											className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}
										>
											{getStatusText(product.status)}
										</span>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
										<div className="flex space-x-2">
											<button className="text-green-600 hover:text-green-900">
												<Edit className="w-4 h-4" />
											</button>
											<button className="text-red-600 hover:text-red-900">
												<Trash2 className="w-4 h-4" />
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* Add Product Modal */}
			{showAddModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
					<div className="bg-white rounded-lg p-6 w-full max-w-md">
						<h3 className="text-lg font-semibold text-gray-900 mb-4">Product Toevoegen</h3>
						<div className="space-y-4">
							<input
								type="text"
								placeholder="Productnaam"
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
							<input
								type="text"
								placeholder="Merk"
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
							<select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
								<option>Selecteer categorie</option>
								{categories.slice(1).map((category) => (
									<option key={category} value={category}>
										{category}
									</option>
								))}
							</select>
							<input
								type="text"
								placeholder="SKU"
								className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
							<div className="grid grid-cols-2 gap-4">
								<input
									type="number"
									placeholder="Voorraad"
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
								/>
								<input
									type="number"
									placeholder="Min. voorraad"
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
								/>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<input
									type="number"
									step="0.01"
									placeholder="Verkoopprijs"
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
								/>
								<input
									type="number"
									step="0.01"
									placeholder="Kostprijs"
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
								/>
							</div>
						</div>
						<div className="flex justify-end space-x-3 mt-6">
							<button
								onClick={() => setShowAddModal(false)}
								className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
							>
								Annuleren
							</button>
							<button
								onClick={() => setShowAddModal(false)}
								className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
							>
								Product Toevoegen
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
