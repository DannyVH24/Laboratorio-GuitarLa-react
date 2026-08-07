import type { CartItem } from '../models/cart-item.model'

const CART_STORAGE_KEY = 'cart'

export function getStoredCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)
    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : []
  } catch {
    return []
  }
}

export function saveCart(cart: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
}
