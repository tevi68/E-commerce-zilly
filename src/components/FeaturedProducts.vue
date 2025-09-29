<template>
    <div class="container mx-auto mt-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 sm:mb-0">Featured Products</h2>
            <div class="flex items-center space-x-4">
                <div class="flex items-center gap-4 overflow-x-auto custom-scrollbar whitespace-nowrap">
                    <button
                        v-for="cat in categories"
                        :key="cat"
                        :class="[
                            'px-4 py-1 rounded-full font-semibold transition text-sm',
                            selectedCategory === cat
                                ? 'bg-green-50 text-green-600'
                                : 'text-gray-700 hover:text-green-600'
                        ]"
                        @click="selectedCategory = cat"
                    >
                        {{ cat }}
                    </button>
                </div>
                <div class="flex items-center gap-2">
                    <button class="w-10 h-10 flex items-center justify-center border border-gray-200 rounded hover:bg-green-50" @click="prevPage">
                        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button class="w-10 h-10 flex items-center justify-center border border-gray-200 rounded hover:bg-green-50" @click="nextPage">
                        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        <div class="relative overflow-hidden overflow-x-auto custom-scrollbar">
            <div 
                class="flex transition-transform duration-300 ease-in-out gap-3" 
                :style="transformStyle"
            >
                <!-- Product Card -->
                <div 
                    v-for="(product, idx) in filteredProducts" 
                    :key="product.id"
                    class="relative flex-none w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 p-2 bg-white rounded-xl border border-gray-200"
                    @mouseenter="hoveredProductIndex = idx"
                    @mouseleave="hoveredProductIndex = null"
                >
                    <!-- Wishlist Icon -->
                    <div class="absolute top-3 right-3 flex flex-col gap-2 items-end z-10">
                        <button 
                            class="w-8 h-8 flex items-center justify-center" 
                            :class="{'text-red-500': product.isFavorite}" 
                            @click="toggleWishlist(product)" 
                            :aria-label="'Favorite ' + product.title"
                        >
                            <i 
                                class="pi pi-heart cursor-pointer text-gray-300" 
                                :class="{'text-red-500': product.isFavorite}" 
                            ></i>
                        </button>
                    </div>

                    <!-- Hover Actions -->
                    <div 
                        v-if="hoveredProductIndex === idx" 
                        class="absolute top-12 right-3 flex flex-col gap-2 items-end z-10"
                    >
                        <button 
                            class="w-8 h-8 flex items-center justify-center" 
                            @click="refreshProduct(product)" 
                            :aria-label="'Refresh ' + product.title"
                        >
                            <i class="pi pi-refresh cursor-pointer text-gray-300"></i>
                        </button>
                        <button 
                            class="w-8 h-8 flex items-center justify-center"
                            @click="goToProductDetail(product)"
                        >
                            <i class="pi pi-search cursor-pointer text-gray-300"></i>
                        </button>
                    </div>

                    <!-- Category -->
                    <div class="text-sm text-gray-500 mb-1">{{ product.category }}</div>

                    <!-- Image -->
                    <div class="flex justify-center items-center my-2 relative">
                        <template v-if="canShowImageInFeatured(product) && getPrimaryImage(product)">
                            <img
                                :src="getPrimaryImage(product) ?? ''"
                                :alt="product.title"
                                class="w-52 h-52 object-contain transition-all cursor-pointer"
                                @click="goToProductDetail(product)"
                            />
                        </template>
                        <template v-else>
                            <div class="w-36 h-36 flex items-center justify-center bg-gray-100 text-gray-400 rounded cursor-default">
                                <span class="text-xs">No image</span>
                            </div>
                        </template>
                    </div>

                    <!-- Tags -->
                    <div class="flex flex-wrap gap-2 mb-2">
                        <template v-for="tag in product.tags" :key="tag">
                            <span class="text-xs bg-gray-100 px-2 py-1 rounded">{{ tag }}</span>
                        </template>
                    </div>

                    <!-- Price -->
                    <div class="flex items-center gap-3 mb-1">
                        <div class="text-sm font-semibold">{{ formatPrice(product.price) }}</div>
                        <div v-if="product.oldPrice" class="text-xs text-gray-400 line-through">
                            {{ product.oldPrice }}
                        </div>
                        <div v-if="product.discount" class="bg-red-600 text-white pl-2 pr-4 h-4 flex items-center relative rounded-r-lg -mr-8 z-5" style="clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);">
                            -{{ product.discount }}%
                        </div>
                    </div>
                    <!-- Out of Stock Badge -->
                    <span v-if="product.outOfStock" class="bg-red-600 text-white text-xs px-3 py-1 absolute top-8 left-3 rounded-full font-medium">
                        Out of Stock
                    </span>

                    <!-- Title -->
                    <div class="text-gray-800 font-medium leading-5 mb-1 line-clamp-2 text-sm">
                        {{ product.title }}
                    </div>

                    <!-- Rating -->
                    <div class="flex items-center justify-between mb-3">
                        <div class="text-sm text-yellow-500">{{ product.rating }} ★</div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="mt-auto w-full flex items-center justify-center">
                        <button 
                            v-if="needsOptions(product)" 
                            @click="openOptions(product)" 
                            class="w-40 bg-green-50 cursor-pointer text-[#1b8057] font-semibold py-2 rounded-full flex items-center justify-center gap-2 hover:bg-green-700 transition hover:text-white"
                        >
                            <svg 
                                viewBox="0 0 576 512" 
                                xmlns="http://www.w3.org/2000/svg" 
                                class="w-4 h-4" 
                                fill="currentColor"
                            >
                                <path d="M560 192l-101.6 .002l-93.11-179.1c-6.062-11.72-20.61-16.37-32.36-10.22c-11.78 6.094-16.34 20.59-10.22 32.34l81.61 156.9H171.7l81.61-156.9C259.4 23.32 254.9 8.822 243.1 2.728C231.3-3.397 216.8 1.228 210.7 12.95l-93.11 179.1L16 192c-8.836 0-16 7.164-16 15.1v32c0 8.836 7.164 15.1 16 15.1h23.11l45.75 205.9C91.37 491.2 117.3 512 147.3 512h281.3c29.1 0 55.97-20.83 62.48-50.12l45.75-205.9H560c8.838 0 16-7.164 16-15.1v-32C576 199.2 568.8 192 560 192zM192 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.166-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432zM304 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.165-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432zM416 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.166-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432z"/>
                            </svg>
                            <span class="text-sm">Select Options</span>
                        </button>

                        <button 
                            v-else 
                            @click="addToCart(product)" 
                            :disabled="product.outOfStock" 
                            class="w-30 bg-green-50 cursor-pointer text-green-700 font-semibold py-2 rounded-full flex items-center justify-center gap-2 hover:bg-green-700 transition hover:text-white"
                        >
                            <svg 
                                viewBox="0 0 576 512" 
                                xmlns="http://www.w3.org/2000/svg" 
                                class="w-4 h-4" 
                                fill="currentColor"
                            >
                                <path d="M560 192l-101.6 .002l-93.11-179.1c-6.062-11.72-20.61-16.37-32.36-10.22c-11.78 6.094-16.34 20.59-10.22 32.34l81.61 156.9H171.7l81.61-156.9C259.4 23.32 254.9 8.822 243.1 2.728C231.3-3.397 216.8 1.228 210.7 12.95l-93.11 179.1L16 192c-8.836 0-16 7.164-16 15.1v32c0 8.836 7.164 15.1 16 15.1h23.11l45.75 205.9C91.37 491.2 117.3 512 147.3 512h281.3c29.1 0 55.97-20.83 62.48-50.12l45.75-205.9H560c8.838 0 16-7.164 16-15.1v-32C576 199.2 568.8 192 560 192zM192 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.166-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432zM304 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.165-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432zM416 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.166-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432z"/>
                            </svg>
                            <span class="text-sm">Add to Cart</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { products as initialProducts } from '../views/store/FeatProductStore'
import { useCartStore } from '../store/cart'
import { useToast } from 'primevue/usetoast'
const store = useCartStore()
const toast = useToast()

const categories = ['All', 'Desserts', 'Vegetables', 'Fresh Fruits']
const selectedCategory = ref('All')
const startIndex = ref(0)
const currentProductsPerView = ref(1)

const products = ref(initialProducts) 

const hoveredProductIndex = ref<number | null>(null)

const router = useRouter()

const filteredProducts = computed(() => {
    const visible = products.value.filter(p => p?.onProductPage === true)
    if (selectedCategory.value === 'All') return visible
    return visible.filter(p => p.category === selectedCategory.value)
})

const transformStyle = computed(() => {
    return `transform: translateX(-${startIndex.value * (100 / currentProductsPerView.value)}%)`
})

const updateProductsPerView = () => {
    const width = window.innerWidth
    if (width >= 1280) {
        currentProductsPerView.value = 6
    } else if (width >= 1024) {
        currentProductsPerView.value = 4
    } else if (width >= 768) {
        currentProductsPerView.value = 3
    } else if (width >= 640) {
        currentProductsPerView.value = 2
    } else {
        currentProductsPerView.value = 1
    }
}

onMounted(() => {
    updateProductsPerView()
    window.addEventListener('resize', updateProductsPerView)

    const favoriteProducts = JSON.parse(localStorage.getItem('favoriteProducts') || '[]')
    products.value.forEach((product) => {
        product.isFavorite = favoriteProducts.includes(product.id)
    })
})

onUnmounted(() => {
    window.removeEventListener('resize', updateProductsPerView)
})

function prevPage() {
    if (startIndex.value > 0) {
        startIndex.value--
    }
}

function nextPage() {
    if (startIndex.value < filteredProducts.value.length - currentProductsPerView.value) {
        startIndex.value++
    }
}

function goToProductDetail(product: any) {
    router.push(`/product/${product.id}`)
}

function getPrimaryImage(product: any): string | null {
    if (!product) return null
    if (Array.isArray(product.images) && product.images.length > 0) return product.images[0]
    if (product.image) return product.image
    return null
}

function canShowImageInFeatured(product: any): boolean {
    if (!product) return false
    const allowed = product.onProductPage === true
    const hasImage = !!getPrimaryImage(product)
    return allowed && hasImage
}

function formatPrice(price: string) {
    const match = price.match(/[\d,.]+/)    
    if (!match) return '$' + price
    return '$' + match[0]
}

function needsOptions(product: any) {
    const hasMultipleTags = Array.isArray(product.tags) && product.tags.length > 1
    const priceRange = /–|-/.test(String(product.price))
    const hasMultipleOptions = (product.options && product.options.length > 1)
    return hasMultipleTags || priceRange || hasMultipleOptions
}

function addToCart(product: any) {
    if (product.outOfStock) {
        alert('Product is out of stock')
        return  
    }
    alert('Added to cart: ' + product.title)
}

function openOptions(product: any) {
    router.push(`/product/${product.id}`)
}

function isInWishlist(product: any) {
    return store.wishlist.has(product.id)
}

const toggleWishlist = (product: any) => {
    if (!product) return

    const favoriteProducts = JSON.parse(localStorage.getItem('favoriteProducts') || '[]')

    if (isInWishlist(product)) {
        const index = favoriteProducts.indexOf(product.id)
        if (index !== -1) {
            favoriteProducts.splice(index, 1)
        }
        product.isFavorite = false
    } else {
        favoriteProducts.push(product.id)
        product.isFavorite = true
    }

    localStorage.setItem('favoriteProducts', JSON.stringify(favoriteProducts))

    toast.add({ severity: 'info', summary: 'Removed', detail: `removed from wishlist`, life: 3000 })
}

function refreshProduct(product: any) {
    alert('Refresh product: ' + product.title)
}
</script>

<style scoped>
.custom-scrollbar {
    scrollbar-width: none;
    -ms-overflow-style: none;
}
.custom-scrollbar::-webkit-scrollbar {
    display: none;
}
</style>
