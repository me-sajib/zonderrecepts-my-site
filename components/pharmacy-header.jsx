"use client"

import { useState } from "react"
import { Search, User, Menu, X, ShoppingCart } from "lucide-react"
import CartButton from "./cart-button"
import Link from "next/link"
import Image from "next/image"

export default function PharmacyHeader() {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen)
	}
	const token = typeof window !== "undefined" ? localStorage.getItem("zondar-recept-auth-token") : null

	return (
		<header className="bg-white shadow-soft sticky top-0 z-50 border-b border-gray-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-20">
					{/* Logo */}
					<div className="flex-shrink-0 flex items-center">
						<Link href="/" className="flex items-center space-x-3 group">
							<Image
								src={"/images/logo/logo.png"}
								alt="Zonderrecept Logo"
								width={180}
								height={48}
								className="h-12 transition-transform group-hover:scale-105"
							/>
						</Link>
					</div>

					{/* Navigation - Desktop */}
					<nav className="hidden md:flex space-x-8">
						<Link
							href="/"
							className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium transition-colors duration-200 relative group"
						>
							Home
							<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
						</Link>
						<Link
							href="/medicijnen"
							className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium transition-colors duration-200 relative group"
						>
							Medicijnen
							<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
						</Link>
						<Link
							href="/over-ons"
							className="text-gray-700 hover:text-blue-600 px-4 py-2 font-medium transition-colors duration-200 relative group"
						>
							Over Ons
						</Link>
					</nav>

					{/* Right Actions */}
					<div className="flex items-center space-x-6">
						{/* User Account */}
						{token ? (
							<Link
								href={"/dashboard"}
								className="text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 group"
							>
								<User className="w-6 h-6 group-hover:scale-110 transition-transform" />
							</Link>
						) : (
							<Link
								href={"/account"}
								className="text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 group"
							>
								<User className="w-6 h-6 group-hover:scale-110 transition-transform" />
							</Link>
						)}

						{/* Cart */}
						<CartButton className="text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 group" />

						{/* Mobile Menu Button */}
						<button
							className="md:hidden text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200"
							onClick={toggleMenu}
						>
							{isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
						</button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			{isMenuOpen && (
				<div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
					<div className="px-4 pt-4 pb-6 space-y-2">
						<Link
							href="/"
							className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors duration-200"
							onClick={() => setIsMenuOpen(false)}
						>
							Home
						</Link>
						<Link
							href="/medicijnen"
							className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors duration-200"
							onClick={() => setIsMenuOpen(false)}
						>
							Medicijnen
						</Link>
						<Link
							href="/dashboard"
							className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors duration-200"
							onClick={() => setIsMenuOpen(false)}
						>
							Mijn Account
						</Link>
					</div>
				</div>
			)}
		</header>
	)
}
