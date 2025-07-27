"use client"

import { Clock, Bell, Mail } from "lucide-react"
import { useState } from "react"

export default function KamagraPage() {
	const [email, setEmail] = useState("")
	const [isSubscribed, setIsSubscribed] = useState(false)

	const handleNotifyMe = (e) => {
		e.preventDefault()
		if (email) {
			setIsSubscribed(true)
			setEmail("")
		}
	}

	return (
		<div className="min-h-screen bg-gray-50 py-12">
			<div className="container mx-auto px-4">
				<div className="max-w-2xl mx-auto text-center">
					{/* Coming Soon Header */}
					<div className="mb-8">
						<div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
							<Clock className="w-10 h-10 text-blue-600" />
						</div>
						<h1 className="text-4xl font-bold text-gray-900 mb-4">Kamagra</h1>
						<p className="text-xl text-gray-600 mb-2">Binnenkort beschikbaar</p>
						<p className="text-gray-500">We werken hard aan het toevoegen van dit product aan ons assortiment</p>
					</div>

					{/* Product Info */}
					<div className="bg-white rounded-xl shadow-sm p-8 mb-8">
						<h2 className="text-2xl font-semibold text-gray-900 mb-4">Wat kunt u verwachten?</h2>
						<div className="text-left space-y-4 text-gray-600">
							<div className="flex items-start">
								<div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
								<p>Hoogwaardige kwaliteit tegen scherpe prijzen</p>
							</div>
							<div className="flex items-start">
								<div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
								<p>Discrete verpakking en snelle levering</p>
							</div>
							<div className="flex items-start">
								<div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
								<p>Verschillende sterktes beschikbaar</p>
							</div>
							<div className="flex items-start">
								<div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
								<p>Bulkkortingen voor grotere hoeveelheden</p>
							</div>
						</div>
					</div>

					{/* Notify Me Form */}
					<div className="bg-white rounded-xl shadow-sm p-8">
						<div className="flex items-center justify-center mb-4">
							<Bell className="w-6 h-6 text-blue-600 mr-2" />
							<h3 className="text-xl font-semibold text-gray-900">Blijf op de hoogte</h3>
						</div>

						{!isSubscribed ? (
							<>
								<p className="text-gray-600 mb-6">
									Laat uw e-mailadres achter en we sturen u een bericht zodra Kamagra beschikbaar is
								</p>
								<form onSubmit={handleNotifyMe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
									<div className="flex-1 relative">
										<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
										<input
											type="email"
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											placeholder="Uw e-mailadres"
											required
											className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
										/>
									</div>
									<button
										type="submit"
										className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
									>
										Waarschuw mij
									</button>
								</form>
							</>
						) : (
							<div className="text-center">
								<div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
									<Bell className="w-6 h-6 text-green-600" />
								</div>
								<h4 className="text-lg font-semibold text-gray-900 mb-2">Bedankt voor uw interesse!</h4>
								<p className="text-gray-600">We sturen u een e-mail zodra Kamagra beschikbaar is in onze webshop.</p>
							</div>
						)}
					</div>

					{/* Back to Products */}
					<div className="mt-8">
						<a href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
							← Terug naar alle producten
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}
