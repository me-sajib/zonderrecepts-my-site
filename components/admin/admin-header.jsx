"use client"

import { useState } from "react"
import { Bell, Search, User, Settings, LogOut, Menu, X } from "lucide-react"

export default function AdminHeader({ onMenuToggle, isMenuOpen }) {
	const [showProfile, setShowProfile] = useState(false)

	const handleLogout = () => {
		localStorage.removeItem('zondar-recept-auth-token');
		typeof window !== 'undefined' && window.location.replace('/');
	}

	return (
		<header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
			<div className="flex items-center justify-between">
				{/* Left Side */}
				<div className="flex items-center space-x-4">
					<button onClick={onMenuToggle} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
						{isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
					</button>


				</div>

				{/* Search Bar */}
				<div className="hidden md:flex flex-1 max-w-md mx-8">
					<div className="relative w-full">
						<Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type="text"
							placeholder="Zoek bestellingen, producten..."
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
						/>
					</div>
				</div>

				{/* Right Side */}
				<div className="flex items-center space-x-4">

					{/* Profile Dropdown */}
					<div className="relative">
						<button
							onClick={() => setShowProfile(!showProfile)}
							className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
						>
							<div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
								<User className="w-4 h-4 text-white" />
							</div>
							<span className="hidden md:block text-sm font-medium text-gray-700">Admin</span>
						</button>

						{showProfile && (
							<div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
								<div className="p-4 border-b border-gray-200">
									<p className="font-medium text-gray-900">Administrator</p>
									<p className="text-sm text-gray-600">ben@zonderrecepts.com</p>
								</div>
								<div className="py-2">
									<button onClick={handleLogout} className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50">
										<LogOut className="w-4 h-4 mr-3" />
										Uitloggen
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</header>
	)
}
