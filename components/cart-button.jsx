"use client";

import { useCart } from "@/context/cart-context";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function CartButton({ className = "" }) {
	const { getCartTotals } = useCart();
	const { itemCount } = getCartTotals();

	return (
		<Link href="/cart"
			className={`relative flex items-center ${className}`}
			aria-label="Shopping cart"
		>
			<ShoppingCart className="w-6 h-6" />
			{itemCount > 0 && (
				<span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
					{itemCount}
				</span>
			)}
		</Link>
	);
}
