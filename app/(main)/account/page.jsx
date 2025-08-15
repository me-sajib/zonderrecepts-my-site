"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield, Users, Award, Truck, Heart, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import axiosInstance from "@/utils/axiosInstance"

export default function LoginPage() {
	const router = useRouter()
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		rememberMe: false,
	})
	const [errors, setErrors] = useState({})
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [showPassword, setShowPassword] = useState(false)

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}))
		// Clear error when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({
				...prev,
				[name]: "",
			}))
		}
	}

	const validateForm = () => {
		const newErrors = {}
		if (!formData.email.trim()) {
			newErrors.email = "E-mail is verplicht"
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "E-mail is ongeldig"
		}
		if (!formData.password) {
			newErrors.password = "Wachtwoord is verplicht"
		}
		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setIsSubmitting(true)
		const toastId = toast.loading("Loading...")
		if (validateForm()) {
			try {
				const response = await axiosInstance.post("/zonderrecepts/login-user", formData)

				if (response?.data?.status) {
					localStorage.setItem("zondar-recept-auth-token", JSON.stringify(response?.data?.user?.token))
					toast.success("Succesvol ingelogd!", { id: toastId, duration: 2000 })
					if (response?.data?.data?.role == "admin") {
						router.push("/admin")
					} else {
						router.push("/dashboard")
					}

				} else {
					toast.error("ongeldig e-mailadres of wachtwoord", {
						id: toastId,
						duration: 2000,
					})
				}
			} catch (error) {
				toast.error("Er is een fout opgetreden", {
					id: toastId,
					duration: 2000,
				})
			}
			setIsSubmitting(false)
		}
	}

	const trustFeatures = [
		{
			icon: Shield,
			title: "100% Veilig",
			description: "SSL-versleuteling en veilige betalingen",
			accent: "from-blue-500 to-indigo-600"
		},
		{
			icon: Truck,
			title: "Snelle Levering",
			description: "Binnen 24-48 uur discreet bij u thuis",
			accent: "from-emerald-500 to-teal-600"
		},
		{
			icon: Award,
			title: "Gecertificeerd",
			description: "EU-goedgekeurde medicijnen",
			accent: "from-purple-500 to-pink-600"
		}
	]

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
			{/* Background Elements */}
			<div className="absolute inset-0">
				<div className="absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-30"></div>
				<div className="absolute bottom-20 right-10 w-40 h-40 bg-green-100 rounded-full opacity-20"></div>
				<div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-100 rounded-full opacity-25"></div>
			</div>

			<div className="relative z-10 min-h-screen flex items-center justify-center py-12 px-4">
				<div className="w-full max-w-6xl mx-auto">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

						{/* Left Side - Login Form */}
						<div className="">
							<div className="bg-white rounded-3xl shadow-2xl p-12 relative overflow-hidden">
								{/* Decorative Background */}
								<div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full opacity-10 -translate-y-16 translate-x-16"></div>
								<div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full opacity-10 translate-y-12 -translate-x-12"></div>

								<div className="relative z-10">
									{/* Header */}
									<div className="text-center mb-10">
										<div className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg">
											<Shield className="w-4 h-4 mr-2" />
											Veilig Inloggen
										</div>
										<h1 className="text-4xl font-bold text-gray-900 mb-4">
											Welkom <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Terug</span>
										</h1>
										<p className="text-xl text-gray-600">
											Log in op uw ZonderRecepts account voor veilige toegang
										</p>
									</div>

									{/* Login Form */}
									<form onSubmit={handleSubmit} className="space-y-8">
										<div>
											<label className="block text-lg font-semibold text-gray-900 mb-3">E-mail Adres</label>
											<div className="relative group">
												<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
													<Mail className="w-6 h-6 text-gray-400 group-focus-within:text-emerald-600 transition-colors" />
												</div>
												<input
													type="email"
													name="email"
													value={formData.email}
													onChange={handleChange}
													className={`w-full pl-14 pr-6 py-4 text-lg border-2 rounded-2xl focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition-all duration-300 ${errors.email ? "border-red-500" : "border-gray-200 hover:border-gray-300"
														}`}
													placeholder="uw.email@example.com"
													required
													disabled={isSubmitting}
												/>
											</div>
											{errors.email && (
												<p className="mt-2 text-sm text-red-600 flex items-center">
													<AlertTriangle className="w-4 h-4 mr-1" />
													{errors.email}
												</p>
											)}
										</div>

										<div>
											<label className="block text-lg font-semibold text-gray-900 mb-3">Wachtwoord</label>
											<div className="relative group">
												<div className="absolute left-4 top-1/2 transform -translate-y-1/2">
													<Lock className="w-6 h-6 text-gray-400 group-focus-within:text-emerald-600 transition-colors" />
												</div>
												<input
													type={showPassword ? "text" : "password"}
													name="password"
													value={formData.password}
													onChange={handleChange}
													className={`w-full pl-14 pr-16 py-4 text-lg border-2 rounded-2xl focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 transition-all duration-300 ${errors.password ? "border-red-500" : "border-gray-200 hover:border-gray-300"
														}`}
													placeholder="Uw wachtwoord"
													required
													disabled={isSubmitting}
												/>
												<button
													type="button"
													onClick={() => setShowPassword(!showPassword)}
													className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
													disabled={isSubmitting}
												>
													{showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
												</button>
											</div>
											{errors.password && (
												<p className="mt-2 text-sm text-red-600 flex items-center">
													<AlertTriangle className="w-4 h-4 mr-1" />
													{errors.password}
												</p>
											)}
										</div>

										<div className="flex items-center justify-between">
											<label className="flex items-center group cursor-pointer">
												<input
													type="checkbox"
													name="rememberMe"
													checked={formData.rememberMe}
													onChange={handleChange}
													className="w-5 h-5 text-emerald-600 rounded-lg border-2 border-gray-300 focus:ring-emerald-500 focus:ring-2 transition-all duration-300"
													disabled={isSubmitting}
												/>
												<span className="ml-3 text-lg text-gray-700 group-hover:text-gray-900 transition-colors">
													Onthoud mij
												</span>
											</label>
										</div>

										<button
											type="submit"
											disabled={isSubmitting}
											className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
										>
											{isSubmitting ? (
												<>
													<div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
													Bezig met inloggen...
												</>
											) : (
												<>
													Inloggen
													<ArrowRight className="w-6 h-6 ml-3" />
												</>
											)}
										</button>
									</form>

									{/* Register Link */}
									<div className="mt-10 text-center">
										<p className="text-lg text-gray-600">
											Nog geen account?{" "}
											<Link
												href="/account/register"
												className="text-emerald-600 hover:text-emerald-700 font-bold transition-colors underline decoration-2 underline-offset-4 hover:decoration-emerald-700"
											>
												Registreer hier
											</Link>
										</p>
									</div>
								</div>
							</div>
						</div>

						{/* Right Side - Trust Features */}
						<div className="order-1 lg:order-2">
							<div className="text-center lg:text-left">
								<div className="mb-12">
									<div className="inline-flex items-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg">
										<Award className="w-4 h-4 mr-2" />
										Al 5+ Jaar Betrouwbaar
									</div>
									<h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
										Uw <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Betrouwbare</span> Online Apotheek
									</h2>
									<p className="text-xl text-gray-600 leading-relaxed">
										Log in om toegang te krijgen tot uw persoonlijke account en profiteer van onze veilige,
										discrete en snelle service voor al uw medicijnbehoeften.
									</p>
								</div>

								{/* Trust Features */}
								<div className="space-y-6">
									{trustFeatures.map((feature, index) => {
										const IconComponent = feature.icon
										return (
											<div key={index} className="flex items-center group">
												<div className={`w-16 h-16 bg-gradient-to-br ${feature.accent} rounded-2xl flex items-center justify-center mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
													<IconComponent className="w-8 h-8 text-white" />
												</div>
												<div>
													<h3 className="text-xl font-bold text-gray-900 mb-1">
														{feature.title}
													</h3>
													<p className="text-gray-600">
														{feature.description}
													</p>
												</div>
											</div>
										)
									})}
								</div>

								{/* Statistics */}
								<div className="mt-12 bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
									<div className="absolute inset-0 opacity-10">
										<div className="absolute inset-0" style={{
											backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
										}}></div>
									</div>
									<div className="relative z-10">
										<div className="grid grid-cols-3 gap-6 text-center">
											<div>
												<div className="text-3xl font-bold mb-1">50K+</div>
												<div className="text-blue-200 text-sm">Tevreden Klanten</div>
											</div>
											<div>
												<div className="text-3xl font-bold mb-1">1000+</div>
												<div className="text-blue-200 text-sm">Producten</div>
											</div>
											<div>
												<div className="text-3xl font-bold mb-1">99.8%</div>
												<div className="text-blue-200 text-sm">Tevredenheid</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
