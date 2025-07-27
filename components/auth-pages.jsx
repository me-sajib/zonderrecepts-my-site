"use client"

import { useState } from "react"
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight, Shield } from "lucide-react"

export default function AuthPages() {
	const [currentPage, setCurrentPage] = useState("login") // 'login', 'register', 'forgot'
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		confirmPassword: "",
		firstName: "",
		lastName: "",
		phone: "",
		acceptTerms: false,
		newsletter: false,
	})

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }))
	}

	const handleLogin = (e) => {
		e.preventDefault()
		alert("Inloggen succesvol!")
	}

	const handleRegister = (e) => {
		e.preventDefault()
		if (formData.password !== formData.confirmPassword) {
			alert("Wachtwoorden komen niet overeen")
			return
		}
		if (!formData.acceptTerms) {
			alert("Accepteer de algemene voorwaarden")
			return
		}
		alert("Account aangemaakt!")
	}

	const handleForgotPassword = (e) => {
		e.preventDefault()
		alert("Reset link verzonden naar uw email!")
	}

	const LoginForm = () => (
		<div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
			<div className="text-center mb-8">
				<div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
					<User className="w-8 h-8" />
				</div>
				<h2 className="text-3xl font-bold text-gray-900">Welkom Terug</h2>
				<p className="text-gray-600 mt-2">Log in op uw ZonderRecepts account</p>
			</div>

			<form onSubmit={handleLogin} className="space-y-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
					<div className="relative">
						<Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type="email"
							value={formData.email}
							onChange={(e) => handleInputChange("email", e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="uw.email@example.com"
							required
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Wachtwoord</label>
					<div className="relative">
						<Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type={showPassword ? "text" : "password"}
							value={formData.password}
							onChange={(e) => handleInputChange("password", e.target.value)}
							className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="Uw wachtwoord"
							required
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
						>
							{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
						</button>
					</div>
				</div>

				<div className="flex items-center justify-between">
					<label className="flex items-center">
						<input type="checkbox" className="text-green-600 rounded" />
						<span className="ml-2 text-sm text-gray-600">Onthoud mij</span>
					</label>
					<button
						type="button"
						onClick={() => setCurrentPage("forgot")}
						className="text-sm text-green-600 hover:text-green-700"
					>
						Wachtwoord vergeten?
					</button>
				</div>

				<button
					type="submit"
					className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
				>
					Inloggen
					<ArrowRight className="w-5 h-5 ml-2" />
				</button>
			</form>

			<div className="mt-8 text-center">
				<p className="text-gray-600">
					Nog geen account?{" "}
					<button
						onClick={() => setCurrentPage("register")}
						className="text-green-600 hover:text-green-700 font-medium"
					>
						Registreer hier
					</button>
				</p>
			</div>

			{/* Social Login */}
			<div className="mt-6">
				<div className="relative">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-gray-300" />
					</div>
					<div className="relative flex justify-center text-sm">
						<span className="px-2 bg-white text-gray-500">Of log in met</span>
					</div>
				</div>

				<div className="mt-6 grid grid-cols-2 gap-3">
					<button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
						<svg className="w-5 h-5" viewBox="0 0 24 24">
							<path
								fill="currentColor"
								d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
							/>
							<path
								fill="currentColor"
								d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
							/>
							<path
								fill="currentColor"
								d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
							/>
							<path
								fill="currentColor"
								d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
							/>
						</svg>
						<span className="ml-2">Google</span>
					</button>

					<button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
						<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
							<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
						</svg>
						<span className="ml-2">Facebook</span>
					</button>
				</div>
			</div>
		</div>
	)

	const RegisterForm = () => (
		<div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
			<div className="text-center mb-8">
				<div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
					<User className="w-8 h-8" />
				</div>
				<h2 className="text-3xl font-bold text-gray-900">Account Aanmaken</h2>
				<p className="text-gray-600 mt-2">Word lid van ZonderRecepts</p>
			</div>

			<form onSubmit={handleRegister} className="space-y-4">
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Voornaam</label>
						<input
							type="text"
							value={formData.firstName}
							onChange={(e) => handleInputChange("firstName", e.target.value)}
							className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="Jan"
							required
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">Achternaam</label>
						<input
							type="text"
							value={formData.lastName}
							onChange={(e) => handleInputChange("lastName", e.target.value)}
							className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="de Vries"
							required
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
					<div className="relative">
						<Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type="email"
							value={formData.email}
							onChange={(e) => handleInputChange("email", e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="uw.email@example.com"
							required
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Telefoon</label>
					<div className="relative">
						<Phone className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type="tel"
							value={formData.phone}
							onChange={(e) => handleInputChange("phone", e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="+31 6 12345678"
							required
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Wachtwoord</label>
					<div className="relative">
						<Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type={showPassword ? "text" : "password"}
							value={formData.password}
							onChange={(e) => handleInputChange("password", e.target.value)}
							className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="Minimaal 8 karakters"
							required
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
						>
							{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
						</button>
					</div>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Bevestig Wachtwoord</label>
					<div className="relative">
						<Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type={showConfirmPassword ? "text" : "password"}
							value={formData.confirmPassword}
							onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
							className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="Herhaal wachtwoord"
							required
						/>
						<button
							type="button"
							onClick={() => setShowConfirmPassword(!showConfirmPassword)}
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
						>
							{showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
						</button>
					</div>
				</div>

				<div className="space-y-3">
					<label className="flex items-start">
						<input
							type="checkbox"
							checked={formData.acceptTerms}
							onChange={(e) => handleInputChange("acceptTerms", e.target.checked)}
							className="mt-1 text-green-600 rounded"
							required
						/>
						<span className="ml-3 text-sm text-gray-700">
							Ik ga akkoord met de{" "}
							<a href="#" className="text-green-600 hover:text-green-700">
								algemene voorwaarden
							</a>{" "}
							en{" "}
							<a href="#" className="text-green-600 hover:text-green-700">
								privacybeleid
							</a>
						</span>
					</label>
					<label className="flex items-start">
						<input
							type="checkbox"
							checked={formData.newsletter}
							onChange={(e) => handleInputChange("newsletter", e.target.checked)}
							className="mt-1 text-green-600 rounded"
						/>
						<span className="ml-3 text-sm text-gray-700">Ik wil de nieuwsbrief ontvangen met aanbiedingen en tips</span>
					</label>
				</div>

				<button
					type="submit"
					className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
				>
					Account Aanmaken
					<ArrowRight className="w-5 h-5 ml-2" />
				</button>
			</form>

			<div className="mt-6 text-center">
				<p className="text-gray-600">
					Al een account?{" "}
					<button onClick={() => setCurrentPage("login")} className="text-green-600 hover:text-green-700 font-medium">
						Log hier in
					</button>
				</p>
			</div>
		</div>
	)

	const ForgotPasswordForm = () => (
		<div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
			<div className="text-center mb-8">
				<div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
					<Lock className="w-8 h-8" />
				</div>
				<h2 className="text-3xl font-bold text-gray-900">Wachtwoord Vergeten</h2>
				<p className="text-gray-600 mt-2">Voer uw email in om een reset link te ontvangen</p>
			</div>

			<form onSubmit={handleForgotPassword} className="space-y-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
					<div className="relative">
						<Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
						<input
							type="email"
							value={formData.email}
							onChange={(e) => handleInputChange("email", e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							placeholder="uw.email@example.com"
							required
						/>
					</div>
				</div>

				<button
					type="submit"
					className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
				>
					Reset Link Versturen
					<ArrowRight className="w-5 h-5 ml-2" />
				</button>
			</form>

			<div className="mt-6 text-center">
				<button onClick={() => setCurrentPage("login")} className="text-green-600 hover:text-green-700 font-medium">
					← Terug naar inloggen
				</button>
			</div>
		</div>
	)

	return (
		<section className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-12 px-4">
			<div className="w-full max-w-md">
				{currentPage === "login" && <LoginForm />}
				{currentPage === "register" && <RegisterForm />}
				{currentPage === "forgot" && <ForgotPasswordForm />}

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
