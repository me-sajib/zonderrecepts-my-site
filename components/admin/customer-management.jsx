"use client"

import { useState, useEffect } from "react"
import axiosInstance from "../../utils/axiosInstance"
import { Eye, ChevronLeft, ChevronRight, Search, User, Mail, Phone, Calendar, Euro, ShoppingCart } from "lucide-react"

export default function CustomerManagement() {
	const [customers, setCustomers] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(1)
	const [searchTerm, setSearchTerm] = useState("")
	const [selectedCustomer, setSelectedCustomer] = useState(null)
	const [showCustomerDetail, setShowCustomerDetail] = useState(false)
	const [loadingCustomer, setLoadingCustomer] = useState(false)
	const customersPerPage = 10

	useEffect(() => {
		fetchCustomers()
	}, [])

	const fetchCustomers = async () => {
		try {
			setLoading(true)
			setError(null)
			const response = await axiosInstance.get("/users/customers")
			setCustomers(response.data || [])
			setTotalPages(Math.ceil((response.data || []).length / customersPerPage))
		} catch (error) {
			console.error("Error fetching customers:", error)
			setError("Er is een fout opgetreden bij het laden van klanten")
		} finally {
			setLoading(false)
		}
	}

	const fetchCustomerById = async (customerId) => {
		try {
			setLoadingCustomer(true)
			const response = await axiosInstance.get(`/users/customer/${customerId}`)
			setSelectedCustomer(response.data)
			setShowCustomerDetail(true)
		} catch (error) {
			console.error("Error fetching customer details:", error)
			alert("Er is een fout opgetreden bij het laden van klant details")
		} finally {
			setLoadingCustomer(false)
		}
	}

	const filteredCustomers = customers.filter(customer =>
		customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.phone?.includes(searchTerm)
	)

	const paginatedCustomers = filteredCustomers.slice(
		(currentPage - 1) * customersPerPage,
		currentPage * customersPerPage
	)

	// Reset to first page when search term changes
	useEffect(() => {
		setCurrentPage(1)
		setTotalPages(Math.ceil(filteredCustomers.length / customersPerPage))
	}, [searchTerm, filteredCustomers.length])

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString('nl-NL', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		})
	}

	const formatCurrency = (amount) => {
		return new Intl.NumberFormat('nl-NL', {
			style: 'currency',
			currency: 'EUR'
		}).format(amount || 0)
	}

	if (showCustomerDetail && selectedCustomer) {
		return (
			<div className="bg-white rounded-lg shadow-sm">
				{/* Header */}
				<div className="p-6 border-b border-gray-200">
					<div className="flex items-center justify-between">
						<div className="flex items-center space-x-3">
							<button
								onClick={() => setShowCustomerDetail(false)}
								className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
							>
								<ChevronLeft className="w-5 h-5" />
							</button>
							<div>
								<h2 className="text-xl font-semibold text-gray-900">Klant Details</h2>
								<p className="text-sm text-gray-500">Bekijk klant informatie</p>
							</div>
						</div>
					</div>
				</div>

				{/* Customer Details */}
				<div className="p-6">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Basic Information */}
						<div className="space-y-4">
							<h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
								Basis Informatie
							</h3>

							<div className="space-y-3">
								<div className="flex items-center space-x-3">
									<User className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Naam</p>
										<p className="font-medium">{selectedCustomer.name}</p>
									</div>
								</div>

								<div className="flex items-center space-x-3">
									<Mail className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Email</p>
										<p className="font-medium">{selectedCustomer.email}</p>
									</div>
								</div>

								<div className="flex items-center space-x-3">
									<Phone className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Telefoon</p>
										<p className="font-medium">{selectedCustomer.phone || 'Niet opgegeven'}</p>
									</div>
								</div>

								<div className="flex items-center space-x-3">
									<Calendar className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Lid sinds</p>
										<p className="font-medium">{formatDate(selectedCustomer.createdAt)}</p>
									</div>
								</div>
							</div>
						</div>

						{/* Order Statistics */}
						<div className="space-y-4">
							<h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
								Bestelling Statistieken
							</h3>

							<div className="space-y-3">
								<div className="flex items-center space-x-3">
									<ShoppingCart className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Totaal Bestellingen</p>
										<p className="font-medium">{selectedCustomer.totalOrders || 0}</p>
									</div>
								</div>

								<div className="flex items-center space-x-3">
									<Euro className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Totaal Uitgegeven</p>
										<p className="font-medium">{formatCurrency(selectedCustomer.totalSpent)}</p>
									</div>
								</div>

								<div className="flex items-center space-x-3">
									<User className="w-5 h-5 text-gray-400" />
									<div>
										<p className="text-sm text-gray-500">Status</p>
										<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${selectedCustomer.status === 'active'
											? 'bg-green-100 text-green-800'
											: 'bg-red-100 text-red-800'
											}`}>
											{selectedCustomer.status === 'active' ? 'Actief' : 'Inactief'}
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Address Information */}
					{selectedCustomer.address && (
						<div className="mt-6 space-y-4">
							<h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
								Adres Informatie
							</h3>
							<div className="bg-gray-50 p-4 rounded-lg">
								<p className="text-gray-700 whitespace-pre-wrap">{selectedCustomer.address}</p>
							</div>
						</div>
					)}
				</div>
			</div>
		)
	}

	return (
		<div className="bg-white rounded-lg shadow-sm">
			{/* Header */}
			<div className="p-6 border-b border-gray-200">
				<div className="flex items-center justify-between">
					<div>
						<h2 className="text-xl font-semibold text-gray-900">Klanten Beheer</h2>
						<p className="text-sm text-gray-500">Beheer alle klanten en hun informatie</p>
					</div>
					<div className="flex items-center space-x-3">
						{/* Search */}
						<div className="relative">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
							<input
								type="text"
								placeholder="Zoek klanten..."
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Table */}
			<div className="overflow-x-auto">
				<table className="min-w-full divide-y divide-gray-200">
					<thead className="bg-gray-50">
						<tr>
							<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Klant
							</th>
							<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Email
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
						{loading ? (
							<tr>
								<td colSpan="7" className="px-6 py-4 text-center text-gray-500">
									Laden...
								</td>
							</tr>
						) : error ? (
							<tr>
								<td colSpan="7" className="px-6 py-4 text-center text-red-500">
									{error}
								</td>
							</tr>
						) : paginatedCustomers.length === 0 ? (
							<tr>
								<td colSpan="7" className="px-6 py-4 text-center text-gray-500">
									Geen klanten gevonden
								</td>
							</tr>
						) : (
							paginatedCustomers.map((customer) => (
								<tr key={customer._id} className="hover:bg-gray-50">
									<td className="px-6 py-4 whitespace-nowrap">
										<div className="flex items-center">
											<div className="flex-shrink-0 h-10 w-10">
												<div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
													<span className="text-sm font-medium text-green-800">
														{customer.name?.charAt(0).toUpperCase()}
													</span>
												</div>
											</div>
											<div className="ml-4">
												<div className="text-sm font-medium text-gray-900">
													{customer.name}
												</div>
												<div className="text-sm text-gray-500">
													Lid sinds {formatDate(customer.createdAt)}
												</div>
											</div>
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{customer.email}
									</td>

									<td className="px-6 py-4 whitespace-nowrap">
										<span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${customer.status === 'active'
											? 'bg-green-100 text-green-800'
											: 'bg-red-100 text-red-800'
											}`}>
											{customer.status === 'active' ? 'Actief' : 'Inactief'}
										</span>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
										<button
											onClick={() => fetchCustomerById(customer._id)}
											disabled={loadingCustomer}
											className="text-green-600 hover:text-green-900 flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
										>
											<Eye className="w-4 h-4" />
											<span>{loadingCustomer ? 'Laden...' : 'Bekijk'}</span>
										</button>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className="px-6 py-4 border-t border-gray-200">
					<div className="flex items-center justify-between">
						<div className="text-sm text-gray-700">
							Toon {((currentPage - 1) * customersPerPage) + 1} tot {Math.min(currentPage * customersPerPage, filteredCustomers.length)} van {filteredCustomers.length} klanten
						</div>
						<div className="flex items-center space-x-2">
							<button
								onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
								disabled={currentPage === 1}
								className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
							>
								<ChevronLeft className="w-4 h-4" />
							</button>

							<span className="px-3 py-1 text-sm text-gray-700">
								Pagina {currentPage} van {totalPages}
							</span>

							<button
								onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
								disabled={currentPage === totalPages}
								className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
							>
								<ChevronRight className="w-4 h-4" />
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
