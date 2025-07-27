"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Home } from "lucide-react"

export default function NotFound() {
	const router = useRouter()
	const [countdown, setCountdown] = useState(10)

	useEffect(() => {
		const timer = setInterval(() => {
			setCountdown((prev) => {
				if (prev <= 1) {
					router.push("/")
					return 0
				}
				return prev - 1
			})
		}, 1000)

		return () => clearInterval(timer)
	}, [router])

	const handleGoHome = () => {
		router.push("/")
	}

	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
			<div className="text-center">
				<h1 className="text-9xl font-bold text-gray-300 mb-4">404</h1>
				<h2 className="text-2xl font-bold text-gray-800 mb-4">Pagina niet gevonden</h2>
				<p className="text-gray-600 mb-8">De pagina die u zoekt bestaat niet.</p>

				<button
					onClick={handleGoHome}
					className="flex items-center justify-center mx-auto px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
				>
					<Home className="mr-2" size={20} />
					Naar Homepage
				</button>
			</div>
		</div>
	)
}
