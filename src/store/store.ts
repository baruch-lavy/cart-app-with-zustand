import { create } from "zustand"
import { products } from "../data/products";
import { type Product } from "../data/products";

type Store = {
    items: (Product)[],
    cartItems: (Product & { quantity: number })[]
    addToCart: (item: Product) => void
    removeOneItemFromCart: (id: number) => void
    removeFromCart: (id: number) => void
    clearCart: () => void
}

export const useStore = create<Store>((set) => ({
    items: products,
    cartItems: [],
    addToCart: (item) =>
        set((currentState) => {
            const existingItem = currentState.cartItems.find((i) => i.id === item.id)
            if (existingItem) {
                return {    
                    cartItems: currentState.cartItems.map((i) =>
                        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                    ),
                }
            }
            return {
                cartItems: [...currentState.cartItems, { ...item, quantity: 1 }],
            }
        }
    ),
    removeOneItemFromCart: (id) =>
        set((currentState) => {
            const existingItem = currentState.cartItems.find((i) => i.id === id)
            if (existingItem) {
                return {    
                    cartItems: currentState.cartItems.map((i) =>
                        i.id === id ? { ...i, quantity: i.quantity - 1 > 0 ? i.quantity - 1 : 0 } : i
                    ),
                }
            }
            return currentState
        }
    ),
    removeFromCart: (id) =>
        set((currentState) => ({
            cartItems: currentState.cartItems.filter((i) => i.id !== id),
        })),
    clearCart: () =>
        set(() => ({
            cartItems: [],
        })),
}))