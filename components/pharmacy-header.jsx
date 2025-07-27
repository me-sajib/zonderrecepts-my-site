"use client"

import { useState } from "react"
import { Search, User, Menu, X } from "lucide-react"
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
		<header className="bg-green-600 shadow-sm sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<div className="flex-shrink-0 flex items-center">
						<a href="/" className="flex items-center space-x-2">
							<Image src={"/images/logo/logo.png"} alt="Zonderrecept Logo" width={150} height={40} className="h-10" />
						</a>
					</div>

					{/* Navigation - Desktop */}
					<nav className="hidden md:flex space-x-8">
						<Link href="/" className="text-white hover:text-yellow-300 px-3 py-2 font-medium">
							Home
						</Link>
						<Link href="/medicijnen" className="text-white hover:text-yellow-300 px-3 py-2 font-medium">
							Medicijnen
						</Link>
						{/* <Link href="/kamagra" className="text-white hover:text-yellow-300 px-3 py-2 font-medium">
							Kamagra
						</Link> */}
					</nav>

					{/* Right Actions */}
					<div className="flex items-center space-x-4">
						{/* User Account */}
						{
							token ? (
								<Link href={"/dashboard"} className="text-white hover:text-yellow-300 p-1">
									<User className="w-6 h-6" />
								</Link>
							) : (
								<Link href={"/account"} className="text-white hover:text-yellow-300 p-1">
									<User className="w-6 h-6" />
								</Link>
							)
						}


						{/* Cart */}
						<CartButton className="text-white hover:text-yellow-300 p-1" />

						{/* Mobile Menu Button */}
						<button className="md:hidden text-white hover:text-yellow-300 p-1" onClick={toggleMenu}>
							{isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
						</button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			{isMenuOpen && (
				<div className="md:hidden bg-green-600 shadow-lg">
					<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
						<a href="/" className="block px-3 py-2 text-white hover:text-yellow-300 font-medium">
							Home
						</a>
						<a href="/medicijnen" className="block px-3 py-2 text-white hover:text-yellow-300 font-medium">
							Medicijnen
						</a>
						<a href="/dashboard" className="block px-3 py-2 text-white hover:text-yellow-300 font-medium">
							Mijn Account
						</a>
					</div>
				</div>
			)}
		</header>
	)
}
