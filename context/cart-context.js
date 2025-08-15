"use client";
import { createContext, useContext, useState, useEffect } from "react";

// Create the cart context
const CartContext = createContext();

// Get product price based on quantity using tiered pricing
const getProductPrice = (product, quantity) => {
	if (!product.prices || typeof product.prices !== "object")
		return product.price || 0;

	if (quantity >= 10 && product.prices[10]) {
		return product.prices[10];
	} else if (quantity >= 3 && product.prices[3]) {
		return product.prices[3];
	} else if (product.prices[1]) {
		return product.prices[1];
	} else {
		return product.price || 0;
	}
};

// Custom hook to use the cart context
export const useCart = () => {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart must be used within a CartProvider");
	}
	return context;
};

export const CartProvider = ({ children }) => {
	const [cart, setCart] = useState([]);
	const [isLoaded, setIsLoaded] = useState(false);

	// Load cart from localStorage on initial render
	useEffect(() => {
		const storedCart = localStorage.getItem("zonderrecept-cart");
		if (storedCart) {
			try {
				setCart(JSON.parse(storedCart));
			} catch (error) {
				console.error("Failed to parse cart from localStorage:", error);
				setCart([]);
			}
		}
		setIsLoaded(true);
	}, []);

	// Save cart to localStorage whenever it changes
	useEffect(() => {
		if (isLoaded) {
			localStorage.setItem("zonderrecept-cart", JSON.stringify(cart));
		}
	}, [cart, isLoaded]);

	// Add item to cart
	const addToCart = (product, quantity = 1) => {
		setCart((prevCart) => {
			const getTieredPrice = (product, quantity) => {
				if (!product.prices || typeof product.prices !== "object")
					return product.price || 0;
				if (quantity >= 10 && product.prices[10]) return product.prices[10];
				if (quantity >= 3 && product.prices[3]) return product.prices[3];
				if (product.prices[1]) return product.prices[1];
				return product.price || 0;
			};

			const existingItem = prevCart.find((item) => item.id === product.id);
			if (existingItem) {
				const newQuantity = Math.min(
					existingItem.quantity + quantity,
					product.maxQuantity || 30
				);

				return prevCart.map((item) =>
					item.id === product.id
						? {
								...item,
								quantity: newQuantity,
								price: getTieredPrice(product, newQuantity),
						  }
						: item
				);
			} else {
				const initialPrice = getTieredPrice(product, quantity);
				return [...prevCart, { ...product, quantity, price: initialPrice }];
			}
		});
	};

	// Remove item from cart
	const removeFromCart = (productId) => {
		setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
	};

	// Update item quantity
	const updateQuantity = (productId, quantity) => {
		if (quantity < 1) return;
		setCart((prevCart) =>
			prevCart.map((item) =>
				item.id === productId
					? { ...item, quantity: Math.min(quantity, item.maxQuantity || 30) }
					: item
			)
		);
	};

	// Clear cart
	const clearCart = () => {
		setCart([]);
	};

	// Calculate cart totals with tiered pricing
	const getCartTotals = () => {
		const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

		// Calculate subtotal using tiered pricing
		const subtotal = cart.reduce((sum, item) => {
			const currentPrice = getProductPrice(item, item.quantity);
			return sum + currentPrice * item.quantity;
		}, 0);

		// Calculate savings from base price (prices[1])
		const savings = cart.reduce((sum, item) => {
			const basePrice = item.prices?.[1] || item.price || 0;
			const currentPrice = getProductPrice(item, item.quantity);
			if (currentPrice < basePrice) {
				return sum + (basePrice - currentPrice) * item.quantity;
			}
			return sum;
		}, 0);

		// Calculate shipping cost
		const shipping = subtotal > 0 ? 5 : 0; // €5 shipping for orders with items

		// Calculate final total
		const finalTotal = subtotal + shipping;

		return { itemCount, subtotal, savings, shipping, finalTotal };
	};

	const value = {
		cart,
		addToCart,
		removeFromCart,
		updateQuantity,
		clearCart,
		getCartTotals,
		getProductPrice, // Export this function for use in components
	};

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
