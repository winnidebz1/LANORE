import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from './supabase';

// Cart Item Interface
export interface CartItem {
    product: Product;
    quantity: number;
    size: string;
    color: string;
}

// Store Interface
interface StoreState {
    // Cart
    cart: CartItem[];
    addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
    removeFromCart: (productId: string, size: string, color: string) => void;
    updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getCartCount: () => number;

    // Wishlist
    wishlist: string[];
    addToWishlist: (productId: string) => void;
    removeFromWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;

    // User
    user: any | null;
    setUser: (user: any) => void;
    clearUser: () => void;

    // UI State
    isCartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    isMobileMenuOpen: boolean;
    setMobileMenuOpen: (open: boolean) => void;
}

export const useStore = create<StoreState>()(
    persist(
        (set, get) => ({
            // Cart State
            cart: [],

            addToCart: (product, size, color, quantity = 1) => {
                set((state) => {
                    const existingItem = state.cart.find(
                        (item) =>
                            item.product.id === product.id &&
                            item.size === size &&
                            item.color === color
                    );

                    if (existingItem) {
                        return {
                            cart: state.cart.map((item) =>
                                item.product.id === product.id &&
                                    item.size === size &&
                                    item.color === color
                                    ? { ...item, quantity: item.quantity + quantity }
                                    : item
                            ),
                        };
                    }

                    return {
                        cart: [...state.cart, { product, size, color, quantity }],
                    };
                });
            },

            removeFromCart: (productId, size, color) => {
                set((state) => ({
                    cart: state.cart.filter(
                        (item) =>
                            !(
                                item.product.id === productId &&
                                item.size === size &&
                                item.color === color
                            )
                    ),
                }));
            },

            updateQuantity: (productId, size, color, quantity) => {
                if (quantity <= 0) {
                    get().removeFromCart(productId, size, color);
                    return;
                }

                set((state) => ({
                    cart: state.cart.map((item) =>
                        item.product.id === productId &&
                            item.size === size &&
                            item.color === color
                            ? { ...item, quantity }
                            : item
                    ),
                }));
            },

            clearCart: () => {
                set({ cart: [] });
            },

            getCartTotal: () => {
                return get().cart.reduce(
                    (total, item) => total + item.product.price * item.quantity,
                    0
                );
            },

            getCartCount: () => {
                return get().cart.reduce((count, item) => count + item.quantity, 0);
            },

            // Wishlist State
            wishlist: [],

            addToWishlist: (productId) => {
                set((state) => {
                    if (!state.wishlist.includes(productId)) {
                        return { wishlist: [...state.wishlist, productId] };
                    }
                    return state;
                });
            },

            removeFromWishlist: (productId) => {
                set((state) => ({
                    wishlist: state.wishlist.filter((id) => id !== productId),
                }));
            },

            isInWishlist: (productId) => {
                return get().wishlist.includes(productId);
            },

            // User State
            user: null,
            setUser: (user) => set({ user }),
            clearUser: () => set({ user: null }),

            // UI State
            isCartOpen: false,
            setCartOpen: (open) => set({ isCartOpen: open }),
            isMobileMenuOpen: false,
            setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
        }),
        {
            name: 'lanore-store',
            partialize: (state) => ({
                cart: state.cart,
                wishlist: state.wishlist,
            }),
        }
    )
);
