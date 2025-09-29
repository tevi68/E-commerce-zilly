<template>
  <div class="container mx-auto p-6">
    <!-- Breadcrumbs -->
    <nav class="text-sm text-gray-500 mb-6">
      <router-link to="/" class="hover:underline">Home</router-link> >
      <span class="text-gray-700">Wishlist</span>
    </nav>

    <h1 class="text-3xl font-bold text-gray-900 mb-6">My Wishlist</h1>

    <div v-if="wishlistProducts.length > 0" class="overflow-x-auto">
      <table class="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead>
          <tr class="bg-gray-100">
            <th class="text-left p-4 font-semibold text-sm text-gray-600">Products</th>
            <th class="text-left p-4 font-semibold text-sm text-gray-600">Price</th>
            <th class="text-left p-4 font-semibold text-sm text-gray-600">Availability</th>
            <th class="text-left p-4 font-semibold text-sm text-gray-600">Add To Cart</th>
            <th class="text-left p-4 font-semibold text-sm text-gray-600"></th>
          </tr>
        </thead>
        <tbody>
            <tr v-for="(product, index) in wishlistProducts" :key="product.id" class="hover:bg-gray-50">
                <td class="p-4 flex items-center">
                    <span>{{ index + 1 }}</span>
                    <Image :src="product.image" alt="thumb" class="w-16 h-16 object-contain mr-4 bg-gray-200 rounded" preview />
                    <router-link :to="`/product/${product.id}`" class="font-medium text-gray-800 hover:text-green-600">{{ product.title }}</router-link>
                </td>
                <td class="p-4 text-gray-700">{{ product.price }}</td>
                <td class="p-4">
                    <span v-if="!product.outOfStock" class="text-green-600">In stock</span>
                    <span v-if="product.outOfStock" class="text-red-500">Out of Stock</span>
                </td>
                <td class="p-4">
                    <button
                    :class="[product.outOfStock ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700', 'px-4 py-2 rounded-full font-semibold transition text-sm']"
                    v-if="product.tags && product.tags.length > 0"
                    @click="addToCart(product)"
                    >
                    <span>Select options</span>
                </button>
                <button
                    v-else
                    :class="[product.outOfStock ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700', 'px-4 py-2 rounded-full font-semibold transition text-sm']"
                    :disabled="product.outOfStock"
                    @click="addToCart(product)"
                >
                    <span>Add to cart</span>
                </button>
            </td>
            <td class="p-4 text-center">
              <button class="text-red-500 hover:text-red-700" @click="confirmRemove(product.id)"><i class="pi pi-trash"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="text-center py-10 border border-gray-200 rounded-lg bg-gray-50">
      <p class="text-gray-600 text-lg mb-4">Your wishlist is empty.</p>
      <router-link to="/" class="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700">Go Shopping</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../store/cart'
import { products as allProducts } from '../views/store/FeatProductStore'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'
import { useRouter } from 'vue-router'

const store = useCartStore()
const toast = useToast()
const confirm = useConfirm()
const router = useRouter()

const wishlistProducts = computed(() => {
  return allProducts.filter(p => store.wishlist.has(p.id))
})

const addToCart = (product: any) => {
  if (product.tags && product.tags.length > 0) {
    // If product has options (tags), navigate to product detail page to select options
    router.push(`/product/${product.id}`)
  } else {
    // Otherwise, add directly to cart with default quantity
    store.addItem({
      id: product.id,
      title: product.title,
      image: product.image,
      qty: 1,
      price: parseFloat(String((product.price as any)).toString().match(/[\d.]+/g)?.[0] || '0')
    })
    toast.add({ severity: 'success', summary: 'Success', detail: `${product.title} added to cart`, life: 3000 })
  }
}

const confirmRemove = (productId: number) => {
  confirm.require({
    message: 'Are you sure you want to remove this item from your wishlist?',
    header: 'Remove from Wishlist',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      store.removeFromWishlist(productId)
      toast.add({ severity: 'info', summary: 'Removed', detail: 'Item removed from wishlist', life: 3000 })
    },
    reject: () => {
      // User cancelled, do nothing
    }
  })
}
</script>

<style scoped>
/* Add any component specific styles here if needed */
</style>
