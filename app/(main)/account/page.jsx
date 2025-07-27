"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield } from "lucide-react"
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
					toast.error(response?.data?.message || "Er is een fout opgetreden", {
						id: toastId,
						duration: 2000,
					})
				}
			} catch (error) {
				toast.error(error?.response?.data?.message || "Er is een fout opgetreden", {
					id: toastId,
					duration: 2000,
				})
			}
			setIsSubmitting(false)
		}
	}

	return (
		<section className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-12 px-4">
			<div className="w-full max-w-md">
				<div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
					<div className="text-center mb-8">
						<div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
							<Lock className="w-8 h-8" />
						</div>
						<h2 className="text-3xl font-bold text-gray-900">Welkom Terug</h2>
						<p className="text-gray-600 mt-2">Log in op uw ZonderRecepts account</p>
					</div>

					<form onSubmit={handleSubmit} className="space-y-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
							<div className="relative">
								<Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
								<input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleChange}
									className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.email ? "border-red-500" : "border-gray-300"
										}`}
									placeholder="uw.email@example.com"
									required
									disabled={isSubmitting}
								/>
							</div>
							{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Wachtwoord</label>
							<div className="relative">
								<Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
								<input
									type={showPassword ? "text" : "password"}
									name="password"
									value={formData.password}
									onChange={handleChange}
									className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.password ? "border-red-500" : "border-gray-300"
										}`}
									placeholder="Uw wachtwoord"
									required
									disabled={isSubmitting}
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
									disabled={isSubmitting}
								>
									{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
								</button>
							</div>
							{errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
						</div>

						<div className="flex items-center justify-between">
							<label className="flex items-center">
								<input
									type="checkbox"
									name="rememberMe"
									checked={formData.rememberMe}
									onChange={handleChange}
									className="text-green-600 rounded"
									disabled={isSubmitting}
								/>
								<span className="ml-2 text-sm text-gray-600">Onthoud mij</span>
							</label>
							<Link href="/forgot_password" className="text-sm text-green-600 hover:text-green-700">
								Wachtwoord vergeten?
							</Link>
						</div>

						<button
							type="submit"
							disabled={isSubmitting}
							className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{isSubmitting ? "Bezig met inloggen..." : "Inloggen"}
							{!isSubmitting && <ArrowRight className="w-5 h-5 ml-2" />}
						</button>
					</form>

					<div className="mt-8 text-center">
						<p className="text-gray-600">
							Nog geen account?{" "}
							<Link href="/account/register" className="text-green-600 hover:text-green-700 font-medium">
								Registreer hier
							</Link>
						</p>
					</div>


				</div>

				{/* Trust Badge */}
				<div className="mt-8 text-center">
					<div className="inline-flex items-center text-sm text-gray-600">
						<Shield className="w-4 h-4 mr-2 text-green-600" />
						Uw gegevens zijn veilig bij ons
					</div>
				</div>
			</div>
		</section>
	)
}
