import { reactive, ref, computed, watch } from 'vue'

export type CartItem = {
  id: number
  title: string
  image: string
  tag?: string
  qty: number
  price: number
  vendor?: string
}

const CART_STORAGE_KEY = 'zilly-cart-items'
const WISHLIST_STORAGE_KEY = 'zilly-wishlist-items'

const items = reactive<CartItem[]>(JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]'))
const wishlist = reactive<Set<number>>(new Set(JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) || '[]')))
const isCartOpen = ref(false)

watch(items, (newItems) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newItems))
}, { deep: true })

watch(wishlist, (newWishlist) => {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(Array.from(newWishlist)))
}, { deep: true })

const addItem = (item: CartItem) => {
  const existing = items.find(i => i.id === item.id && i.tag === item.tag)
  if (existing) {
    existing.qty += item.qty
  } else {
    items.push({ ...item })
  }
  isCartOpen.value = true
}

const updateQty = (index: number, qty: number) => {
  if (items[index]) {
    items[index].qty = Math.max(1, qty)
  }
}

const removeItem = (index: number) => {
  items.splice(index, 1)
}

const clearCart = () => {
  items.splice(0, items.length)
}

const subtotal = computed(() => items.reduce((s, i) => s + i.qty * i.price, 0))
const cartCount = computed(() => items.reduce((s, i) => s + i.qty, 0))
const wishlistCount = computed(() => wishlist.size)

const addToWishlist = (id: number) => {
  wishlist.add(id)
}

const removeFromWishlist = (id: number) => {
  wishlist.delete(id)
}

export const useCartStore = () => ({
  items,
  wishlist,
  isCartOpen,
  addItem,
  updateQty,
  removeItem,
  clearCart,
  subtotal,
  cartCount,
  wishlistCount,
  addToWishlist,
  removeFromWishlist,
})
