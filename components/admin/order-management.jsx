
"use client"

import { useEffect, useState } from "react"
import {
	Search,
	Eye,
	Edit,
	X,
	Package,
	CreditCard,
	Truck,
	Check,
	Clock,
	User,
	MapPin,
	ShoppingCart,
	Tag,
	ChevronLeft,
	ChevronRight,
	EuroIcon,
} from "lucide-react"
import axiosInstance from "@/utils/axiosInstance"

export default function OrderManagement() {

	const [searchQuery, setSearchQuery] = useState("")
	const [statusFilter, setStatusFilter] = useState("all")
	const [paymentFilter, setPaymentFilter] = useState("all")
	const [selectedOrder, setSelectedOrder] = useState(null)
	const [editingOrder, setEditingOrder] = useState(null)
	const [selectedStatus, setSelectedStatus] = useState("")
	const [selectedPaymentStatus, setSelectedPaymentStatus] = useState("")
	const [discountCode, setDiscountCode] = useState("")
	const [updatingOrder, setUpdatingOrder] = useState(null)
	const [applyingDiscount, setApplyingDiscount] = useState(false)
	const [refetch, setRefetch] = useState(false)

	// Pagination state
	const [currentPage, setCurrentPage] = useState(1)
	const [itemsPerPage] = useState(10)

	const [orders, setOrders] = useState([]) // Initialize with an empty array
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const fetchAllOrders = async () => {
			try {
				const { data } = await axiosInstance("/zonderrecepts/all-orders")
				setOrders([...data?.data])
				setLoading(false)
			} catch (error) {
				console.error("Error fetching orders:", error)
				setLoading(false)
			}
		}

		fetchAllOrders()
	}, [])

	// Reset to first page when filters change
	useEffect(() => {
		setCurrentPage(1)
	}, [searchQuery, statusFilter, paymentFilter])

	const [filteredOrders, setFilteredOrders] = useState(orders)

	const statusOptions = [
		{ value: "all", label: "All Statuses" },
		{ value: "pending", label: "Pending" },
		{ value: "processing", label: "Processing" },
		{ value: "shipped", label: "Shipped" },
		{ value: "delivered", label: "Delivered" },
		{ value: "cancelled", label: "Cancelled" },
	]

	const paymentStatusOptions = [
		{ value: "all", label: "All Payment Status" },
		{ value: "pending", label: "Pending" },
		{ value: "paid", label: "Paid" },
		{ value: "failed", label: "Failed" },
		{ value: "refunded", label: "Refunded" },
	]

	const getStatusColor = (status) => {
		switch (status) {
			case "pending":
				return "bg-yellow-100 text-yellow-800"
			case "processing":
				return "bg-blue-100 text-blue-800"
			case "shipped":
				return "bg-purple-100 text-purple-800"
			case "delivered":
				return "bg-green-100 text-green-800"
			case "cancelled":
				return "bg-red-100 text-red-800"
			default:
				return "bg-gray-100 text-gray-800"
		}
	}

	const getPaymentStatusColor = (status) => {
		switch (status) {
			case "pending":
				return "bg-yellow-100 text-yellow-800"
			case "paid":
				return "bg-green-100 text-green-800"
			case "failed":
				return "bg-red-100 text-red-800"
			case "refunded":
				return "bg-orange-100 text-orange-800"
			default:
				return "bg-gray-100 text-gray-800"
		}
	}

	const getStatusIcon = (status) => {
		switch (status) {
			case "pending":
				return Clock
			case "processing":
				return Package
			case "shipped":
				return Truck
			case "delivered":
				return Check
			case "cancelled":
				return X
			default:
				return Clock
		}
	}

	// Helper functions for confirmation
	const needsConfirmation = (currentStatus, newStatus, type) => {
		if (type === "order") {
			return newStatus === "cancelled" || newStatus === "delivered"
		}
		if (type === "payment") {
			return newStatus === "failed" || (currentStatus === "paid" && newStatus !== "paid")
		}
		return false
	}

	const getConfirmationMessage = (currentStatus, newStatus, type, orderId) => {
		if (type === "order") {
			if (newStatus === "cancelled") {
				return `Are you sure you want to cancel order ${orderId}? This action cannot be undone and the customer will be notified.`
			}
			if (newStatus === "delivered") {
				return `Mark order ${orderId} as delivered? The customer will be notified of the delivery.`
			}
		}
		if (type === "payment") {
			if (newStatus === "failed") {
				return `Mark payment for order ${orderId} as failed? The customer will be notified.`
			}
			if (currentStatus === "paid" && newStatus !== "paid") {
				return `Change payment status from paid to ${newStatus} for order ${orderId}? Please review order processing.`
			}
		}
		return `Are you sure you want to update the ${type} status to ${newStatus}?`
	}

	// Mock toast function (replace with your actual toast implementation)
	const toast = {
		loading: (message) => {
			console.log("Loading:", message)
			return Date.now()
		},
		success: (message, options) => {
			console.log("Success:", message)
		},
		error: (message, options) => {
			console.log("Error:", message)
		},
	}


	// Handle order status update
	const handleOrderStatusUpdate = async (orderId, newStatus) => {
		const currentOrder = orders.find((order) => order._id === orderId)
		const currentStatus = currentOrder?.orderStatus

		// Check if confirmation is needed
		if (needsConfirmation(currentStatus, newStatus, "order")) {
			const confirmMessage = getConfirmationMessage(currentStatus, newStatus, "order", orderId)
			if (!window.confirm(confirmMessage)) {
				return // User canceled the action
			}
		}

		setUpdatingOrder(orderId)
		const toastId = toast.loading("Updating order status...")

		try {
			const { data } = await axiosInstance.put(`/orders/${orderId}`, {
				orderStatus: newStatus,
			})

			if (data.status) {
				// Update local state
				setOrders(orders.map((order) => (order._id === orderId ? { ...order, orderStatus: newStatus } : order)))
				setFilteredOrders(
					filteredOrders.map((order) => (order._id === orderId ? { ...order, orderStatus: newStatus } : order)),
				)

				// Show different success messages based on status
				let successMessage = "Order status updated successfully!"
				if (newStatus === "cancelled") {
					successMessage = "Order has been canceled. Customer will be notified."
				} else if (newStatus === "delivered") {
					successMessage = "Order marked as delivered. Customer will be notified."
				}

				toast.success(successMessage, { id: toastId })
			}
		} catch (error) {
			console.error("Error updating order status:", error)
			toast.error("Failed to update order status", { id: toastId })
		} finally {
			setUpdatingOrder(null)
		}
	}

	// Handle payment status update
	const handlePaymentStatusUpdate = async (orderId, newStatus) => {
		const currentOrder = orders.find((order) => order._id === orderId)
		const currentStatus = currentOrder?.paymentStatus

		// Check if confirmation is needed
		if (needsConfirmation(currentStatus, newStatus, "payment")) {
			const confirmMessage = getConfirmationMessage(currentStatus, newStatus, "payment", orderId)
			if (typeof window !== "undefined" && !window.confirm(confirmMessage)) {
				return // User canceled the action
			}
		}

		setUpdatingOrder(orderId)
		const toastId = toast.loading("Updating payment status...")

		try {
			const { data } = await axiosInstance.put(`/orders/${orderId}`, {
				paymentStatus: newStatus,
			})

			if (data.status) {
				// Update local state
				setOrders(orders.map((order) => (order._id === orderId ? { ...order, paymentStatus: newStatus } : order)))
				setFilteredOrders(
					filteredOrders.map((order) => (order._id === orderId ? { ...order, paymentStatus: newStatus } : order)),
				)

				// Show different success messages based on status
				let successMessage = "Payment status updated successfully!"
				if (newStatus === "failed") {
					successMessage = "Payment marked as failed. Customer will be notified."
				} else if (currentStatus === "paid" && newStatus !== "paid") {
					successMessage = "Payment status changed. Please review order processing."
				}

				toast.success(successMessage, { id: toastId })
			}
		} catch (error) {
			console.error("Error updating payment status:", error)
			toast.error("Failed to update payment status", { id: toastId })
		} finally {
			setUpdatingOrder(null)
		}
	}

	const handleApplyDiscount = async (order) => {
		if (!discountCode.trim()) {
			alert("Please enter a discount code")
			return
		}
		setApplyingDiscount(true)
		try {
			// Your discount API call logic here
			console.log("Applying discount:", { orderId: order._id, discountCode })
			// Simulate API call
			setTimeout(() => {
				setApplyingDiscount(false)
				setDiscountCode("")
				alert("Discount applied successfully!")
			}, 1000)
		} catch (error) {
			console.error("Error applying discount:", error)
			setApplyingDiscount(false)
		}
	}

	const openEditModal = (order) => {
		setEditingOrder(order)
		setSelectedStatus(order.orderStatus)
		setSelectedPaymentStatus(order.paymentStatus)
	}

	const currentFilteredOrders = orders.filter((order) => {
		const matchesSearch =
			order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
			order.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
			`${order.firstName} ${order.lastName}`.toLowerCase().includes(searchQuery.toLowerCase())
		const matchesStatus = statusFilter === "all" || order.orderStatus === statusFilter
		const matchesPayment = paymentFilter === "all" || order.paymentStatus === paymentFilter
		return matchesSearch && matchesStatus && matchesPayment
	})

	// Pagination logic
	const totalPages = Math.ceil(currentFilteredOrders.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const endIndex = startIndex + itemsPerPage
	const currentOrders = currentFilteredOrders.slice(startIndex, endIndex)

	const goToNextPage = () => {
		if (currentPage < totalPages) {
			setCurrentPage(currentPage + 1)
		}
	}

	const goToPreviousPage = () => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1)
		}
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div>
				<h2 className="text-2xl font-bold text-gray-900">Order Management</h2>
				<p className="text-gray-600">Manage and track all orders</p>
			</div>

			{/* Stats */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<EuroIcon className="w-8 h-8 text-yellow-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Pending</p>
							<p className="text-xl font-bold text-gray-900">
								{orders.filter((o) => o.paymentStatus === "pending").length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<Package className="w-8 h-8 text-blue-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Processing</p>
							<p className="text-xl font-bold text-gray-900">
								{orders.filter((o) => o.orderStatus === "processing").length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<Truck className="w-8 h-8 text-purple-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Shipped</p>
							<p className="text-xl font-bold text-gray-900">
								{orders.filter((o) => o.orderStatus === "shipped").length}
							</p>
						</div>
					</div>
				</div>
				<div className="bg-white p-4 rounded-lg border border-gray-200">
					<div className="flex items-center">
						<CreditCard className="w-8 h-8 text-green-600" />
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-600">Paid</p>
							<p className="text-xl font-bold text-gray-900">
								{orders.filter((o) => o.paymentStatus === "paid").length}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Filters */}
			<div className="bg-white p-4 rounded-lg border border-gray-200">
				<div className="flex flex-col lg:flex-row gap-4">
					<div className="flex-1">
						<div className="relative">
							<Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
							<input
								type="text"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="Search orders..."
								className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
						</div>
					</div>
					<div className="flex flex-col sm:flex-row gap-2">
						<select
							value={statusFilter}
							onChange={(e) => setStatusFilter(e.target.value)}
							className="px-3 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
						>
							{statusOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
						<select
							value={paymentFilter}
							onChange={(e) => setPaymentFilter(e.target.value)}
							className="px-3 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
						>
							{paymentStatusOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* Responsive Orders Table */}
			<div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full min-w-[800px]">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Order
								</th>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Customer
								</th>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Total
								</th>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Payment
								</th>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Status
								</th>
								<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{
								loading && (
									<tr>
										<td colSpan="6" className="px-4 py-4 text-center text-gray-500">
											Loading...
										</td>
									</tr>
								)
							}
							{
								currentOrders.map((order) => {
									const StatusIcon = getStatusIcon(order.orderStatus)
									const isUpdating = updatingOrder === order._id
									return (
										<tr key={order._id} className="hover:bg-gray-50">
											<td className="px-4 py-4 whitespace-nowrap">
												<div className="text-sm font-medium text-gray-900">#{order.orderNumber}</div>
												<div className="text-sm text-gray-500">{order.items.length} items</div>
											</td>
											<td className="px-4 py-4 whitespace-nowrap">
												<div className="text-sm font-medium text-gray-900">
													{order.firstName} {order.lastName}
													{/* is guest order */}
													{order.isGuestOrder && <span className="text-xs text-black ml-2 bg-green-100 px-2 py-1 rounded-full">Guest Order</span>}
												</div>
												<div className="text-sm text-gray-500">{order.email}</div>
											</td>
											<td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
												{new Date(order.createdAt).toLocaleDateString()}
											</td>
											<td className="px-4 py-4 whitespace-nowrap">
												<div className="text-sm font-medium text-gray-900">€{order.totalAmount.toFixed(2)}</div>
												{order.discountPercentage > 0 && (
													<div className="text-xs text-green-600">-{order.discountPercentage}% discount</div>
												)}
											</td>
											<td className="px-4 py-4 whitespace-nowrap">
												<select
													value={order.paymentStatus}
													onChange={(e) => handlePaymentStatusUpdate(order._id, e.target.value)}
													disabled={isUpdating}
													className={`text-xs px-2 py-1 rounded-full border-0 font-semibold ${getPaymentStatusColor(order.paymentStatus)} ${isUpdating ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
														}`}
												>
													<option value="pending">Pending</option>
													<option value="paid">Paid</option>
													<option value="failed">Failed</option>
													<option value="refunded">Refunded</option>
												</select>
											</td>
											<td className="px-4 py-4 whitespace-nowrap">
												<select
													value={order.orderStatus}
													onChange={(e) => handleOrderStatusUpdate(order._id, e.target.value)}
													disabled={isUpdating}
													className={`text-xs px-2 py-1 rounded-full border-0 font-semibold ${getStatusColor(order.orderStatus)} ${isUpdating ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
														}`}
												>
													<option value="pending">Pending</option>
													<option value="processing">Processing</option>
													<option value="shipped">Shipped</option>
													<option value="delivered">Delivered</option>
													<option value="cancelled">Cancelled</option>
												</select>
											</td>
											<td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
												<div className="flex space-x-2">
													<button
														onClick={() => setSelectedOrder(order)}
														className="text-blue-600 hover:text-blue-900"
														title="View Details"
													>
														<Eye className="w-4 h-4" />
													</button>
												</div>
											</td>
										</tr>
									)
								})}
						</tbody>
					</table>
				</div>

				{/* Pagination */}
				{totalPages > 1 && (
					<div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
						<div className="flex items-center justify-between">
							<div className="flex-1 flex justify-between sm:hidden">
								<button
									onClick={goToPreviousPage}
									disabled={currentPage === 1}
									className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Previous
								</button>
								<button
									onClick={goToNextPage}
									disabled={currentPage === totalPages}
									className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
								>
									Next
								</button>
							</div>
							<div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
								<div>
									<p className="text-sm text-gray-700">
										Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
										<span className="font-medium">{Math.min(endIndex, currentFilteredOrders.length)}</span> of{" "}
										<span className="font-medium">{currentFilteredOrders.length}</span> results
									</p>
								</div>
								<div>
									<nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
										<button
											onClick={goToPreviousPage}
											disabled={currentPage === 1}
											className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
										>
											<span className="sr-only">Previous</span>
											<ChevronLeft className="h-5 w-5" aria-hidden="true" />
										</button>
										<button
											onClick={goToNextPage}
											disabled={currentPage === totalPages}
											className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
										>
											<span className="sr-only">Next</span>
											<ChevronRight className="h-5 w-5" aria-hidden="true" />
										</button>
									</nav>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>

			{/* Order Detail Modal */}
			{selectedOrder && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
						<div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
							<h3 className="text-lg font-semibold text-gray-900">Order #{selectedOrder.orderNumber}</h3>
							<button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600">
								<X className="w-6 h-6" />
							</button>
						</div>

						<div className="p-6 space-y-6">
							{/* Customer & Order Info */}
							<div className="grid md:grid-cols-2 gap-6">
								<div>
									<h4 className="font-medium text-gray-900 mb-3 flex items-center">
										<User className="w-4 h-4 mr-2" />
										Customer Information
									</h4>
									<div className="bg-gray-50 p-4 rounded-lg space-y-2">
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Name:</span> {selectedOrder.firstName}{" "}
											{selectedOrder.lastName}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Email:</span> {selectedOrder.email}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Phone:</span> {selectedOrder.phone}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Guest Order:</span>{" "}
											{selectedOrder.isGuestOrder ? "Yes" : "No"}
										</p>
									</div>
								</div>

								<div>
									<h4 className="font-medium text-gray-900 mb-3 flex items-center">
										<MapPin className="w-4 h-4 mr-2" />
										Shipping Address
									</h4>
									<div className="bg-gray-50 p-4 rounded-lg space-y-2">
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Address:</span> {selectedOrder.address}{" "}
											{selectedOrder.streetNumber} {selectedOrder.houseNumber}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">City:</span> {selectedOrder.city}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Postal Code:</span> {selectedOrder.postalCode}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Country:</span> {selectedOrder.country}
										</p>
									</div>
								</div>
							</div>

							{/* Order Items */}
							<div>
								<h4 className="font-medium text-gray-900 mb-3 flex items-center">
									<ShoppingCart className="w-4 h-4 mr-2" />
									Order Items
								</h4>
								<div className="space-y-3">
									{selectedOrder.items.map((item, index) => (
										<div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
											<div className="flex items-center space-x-3">
												<img
													src={item.imageUrl || "/placeholder.svg"}
													alt={item.name}
													className="w-12 h-12 rounded-lg object-cover"
												/>
												<div>
													<p className="font-medium text-gray-900">{item.name}</p>
													<p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
												</div>
											</div>
											<div className="text-right">
												<p className="font-medium text-gray-900">€{(item.totalPrice || (item.price * item.quantity)).toFixed(2)}</p>
												{item.discountPrice > 0 && (
													<p className="text-sm text-green-600">
														Discounted: €{(item.discountPrice * item.quantity).toFixed(2)}
													</p>
												)}
											</div>
										</div>
									))}
								</div>
							</div>

							{/* Payment & Pricing */}
							<div className="grid md:grid-cols-2 gap-6">
								<div>
									<h4 className="font-medium text-gray-900 mb-3 flex items-center">
										<CreditCard className="w-4 h-4 mr-2" />
										Payment Information
									</h4>
									<div className="bg-gray-50 p-4 rounded-lg space-y-2">
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Method:</span> {selectedOrder.paymentMethod}
										</p>
										<p className="text-gray-900">
											<span className="font-medium text-gray-700">Status:</span>
											<span
												className={`ml-2 px-2 py-1 text-xs rounded-full ${getPaymentStatusColor(selectedOrder.paymentStatus)}`}
											>
												{selectedOrder.paymentStatus}
											</span>
										</p>
									</div>
								</div>

								<div>
									<h4 className="font-medium text-gray-900 mb-3 flex items-center">
										<Tag className="w-4 h-4 mr-2" />
										Order Summary
									</h4>
									<div className="bg-gray-50 p-4 rounded-lg space-y-2">
										<div className="flex justify-between text-gray-900">
											<span className="text-gray-700">Subtotal:</span>
											<span>€{selectedOrder.subtotal.toFixed(2)}</span>
										</div>
										<div className="flex justify-between text-gray-900">
											<span className="text-gray-700">Shipping:</span>
											<span>€{selectedOrder.shipping.toFixed(2)}</span>
										</div>
										{selectedOrder.discountPercentage > 0 && (
											<div className="flex justify-between text-green-600">
												<span>Discount ({selectedOrder.discountCode}):</span>
												<span>-€{selectedOrder.discountAmount}</span>
											</div>
										)}
										<div className="flex justify-between font-bold border-t pt-2 text-gray-900">
											<span>Total:</span>
											<span>€{selectedOrder.totalAmount.toFixed(2)}</span>
										</div>
									</div>
								</div>
							</div>

							{/* Notes */}
							{selectedOrder.notes && (
								<div>
									<h4 className="font-medium text-gray-900 mb-3">Notes</h4>
									<div className="bg-gray-50 p-4 rounded-lg">
										<p className="text-gray-900">{selectedOrder.notes}</p>
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			)}


		</div>
	)
}
