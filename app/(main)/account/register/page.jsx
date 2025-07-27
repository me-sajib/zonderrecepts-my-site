"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
	Eye,
	EyeOff,
	Mail,
	Lock,
	User,
	ArrowRight,
	Shield,
} from "lucide-react";
import { toast } from "sonner";
import axiosInstance from "@/utils/axiosInstance";

export default function RegisterPage() {
	const router = useRouter();
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
		agreeTerms: false,
	});
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));

		// Clear error when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({
				...prev,
				[name]: "",
			}));
		}
	};

	const validateForm = () => {
		const newErrors = {};

		if (!formData.name.trim()) {
			newErrors.name = "Naam is verplicht";
		}

		if (!formData.email.trim()) {
			newErrors.email = "E-mail is verplicht";
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "E-mail is ongeldig";
		}

		if (!formData.password) {
			newErrors.password = "Wachtwoord is verplicht";
		} else if (formData.password.length < 5) {
			newErrors.password = "Wachtwoord moet minimaal 5 tekens bevatten";
		}

		if (!formData.confirmPassword) {
			newErrors.confirmPassword = "Bevestig wachtwoord is verplicht";
		} else if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = "Wachtwoorden komen niet overeen";
		}

		if (!formData.agreeTerms) {
			newErrors.agreeTerms = "U moet akkoord gaan met de algemene voorwaarden";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const toastId = toast.loading("Loading...");

		if (validateForm()) {
			try {
				const response = await axiosInstance.post("/zonderrecepts/register-user", {
					name: formData.name,
					email: formData.email,
					password: formData.password,
					site: "https://zonderrecepts.com/",
				});

				if (response?.data?.status) {
					localStorage.setItem(
						"zondar-recept-auth-token",
						JSON.stringify(response.data.token)
					);
					toast.dismiss(toastId);
					toast.success("Succesvol geregistreerd!", {
						duration: 2000,
					});
					router.push("/account");
				} else {
					toast.dismiss(toastId);
					toast.error(response?.data?.message || "Er is een fout opgetreden", {
						duration: 2000,
					});
				}
			} catch (error) {
				toast.dismiss(toastId);
				toast.error(
					error?.response?.data?.message || "Er is een fout opgetreden",
					{
						duration: 2000,
					}
				);
			}
		} else {
			toast.dismiss(toastId);
		}
	};

	return (
		<section className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-12 px-4">
			<div className="w-full max-w-md">
				<div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
					<div className="text-center mb-8">
						<div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
							<User className="w-8 h-8" />
						</div>
						<h2 className="text-3xl font-bold text-gray-900">
							Account Aanmaken
						</h2>
						<p className="text-gray-600 mt-2">Word lid van ZonderRecepts</p>
					</div>

					<form onSubmit={handleSubmit} className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Naam *
							</label>
							<div className="relative">
								<User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
								<input
									type="text"
									name="name"
									value={formData.name}
									onChange={handleChange}
									disabled={isSubmitting}
									className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.name ? "border-red-500" : ""
										} ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
									placeholder="Uw volledige naam"
									required
								/>
							</div>
							{errors.name && (
								<p className="mt-1 text-sm text-red-600">{errors.name}</p>
							)}
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Email *
							</label>
							<div className="relative">
								<Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
								<input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleChange}
									disabled={isSubmitting}
									className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.email ? "border-red-500" : ""
										} ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
									placeholder="uw.email@example.com"
									required
								/>
							</div>
							{errors.email && (
								<p className="mt-1 text-sm text-red-600">{errors.email}</p>
							)}
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Wachtwoord *
							</label>
							<div className="relative">
								<Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
								<input
									type={showPassword ? "text" : "password"}
									name="password"
									value={formData.password}
									onChange={handleChange}
									disabled={isSubmitting}
									className={`w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.password ? "border-red-500" : ""
										} ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
									placeholder="Minimaal 5 karakters"
									required
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									disabled={isSubmitting}
									className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showPassword ? (
										<EyeOff className="w-5 h-5" />
									) : (
										<Eye className="w-5 h-5" />
									)}
								</button>
							</div>
							{errors.password && (
								<p className="mt-1 text-sm text-red-600">{errors.password}</p>
							)}
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Bevestig Wachtwoord *
							</label>
							<div className="relative">
								<Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
								<input
									type={showConfirmPassword ? "text" : "password"}
									name="confirmPassword"
									value={formData.confirmPassword}
									onChange={handleChange}
									disabled={isSubmitting}
									className={`w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${errors.confirmPassword ? "border-red-500" : ""
										} ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
									placeholder="Herhaal wachtwoord"
									required
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword(!showConfirmPassword)}
									disabled={isSubmitting}
									className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showConfirmPassword ? (
										<EyeOff className="w-5 h-5" />
									) : (
										<Eye className="w-5 h-5" />
									)}
								</button>
							</div>
							{errors.confirmPassword && (
								<p className="mt-1 text-sm text-red-600">
									{errors.confirmPassword}
								</p>
							)}
						</div>

						<div className="space-y-3">
							<label className="flex items-start">
								<input
									type="checkbox"
									name="agreeTerms"
									checked={formData.agreeTerms}
									onChange={handleChange}
									disabled={isSubmitting}
									className="mt-1 text-green-600 rounded"
									required
								/>
								<span className="ml-3 text-sm text-gray-700">
									Ik ga akkoord met de{" "}
									<Link
										href="/terms"
										className="text-green-600 hover:text-green-700"
									>
										algemene voorwaarden
									</Link>{" "}
									en{" "}
									<Link
										href="/privacy"
										className="text-green-600 hover:text-green-700"
									>
										privacybeleid
									</Link>
								</span>
							</label>
							{errors.agreeTerms && (
								<p className="mt-1 text-sm text-red-600">{errors.agreeTerms}</p>
							)}
						</div>

						<button
							type="submit"
							disabled={isSubmitting}
							className={`w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
								}`}
						>
							{isSubmitting ? "Registreren..." : "Account Aanmaken"}
							{!isSubmitting && <ArrowRight className="w-5 h-5 ml-2" />}
						</button>
					</form>

					<div className="mt-6 text-center">
						<p className="text-gray-600">
							Al een account?{" "}
							<Link
								href="/account"
								className="text-green-600 hover:text-green-700 font-medium"
							>
								Log hier in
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
	);
}
