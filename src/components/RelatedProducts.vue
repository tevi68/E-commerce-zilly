<template>
    <div class="container mx-auto mt-10">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 class="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">Related Products</h2>
            <div class="flex items-center space-x-4">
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
        <div class="relative overflow-hidden overflow-x-auto custom-scrollbar mt-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4" :style="transformStyle">
                <div v-for="(product, idx) in products" :key="idx">
                    <div
                        class="bg-white border cursor-pointer border-gray-200 rounded-sm p-5 flex flex-col gap-3 hover:shadow-sm transition-shadow relative overflow-hidden"
                        @mouseenter="hoveredProductIndex = idx"
                        @mouseleave="hoveredProductIndex = null"
                        @click="goToProductDetail(product)"
                    >
                <!-- Top right icons -->
                <div class="absolute top-3 right-3 flex flex-col gap-2 items-end">
                    <button class="w-8 h-8 flex items-center justify-center" :class="{'text-green-500': product.isFavorite}" @click="toggleFavorite(product)" :aria-label="'Favorite ' + product.title">
                        <i class="pi pi-heart cursor-pointer text-gray-300" :class="{'text-green-500': product.isFavorite}"></i>
                    </button>
                </div>
                <div v-if="hoveredProductIndex === idx" class="absolute top-12 right-3 flex flex-col gap-2 items-end">
                    <button class="w-8 h-8 flex items-center justify-center" @click="refreshProduct(product)" :aria-label="'Refresh ' + product.title">
                        <i class="pi pi-refresh cursor-pointer text-gray-300"></i>
                    </button>
                    <button class="w-8 h-8 flex items-center justify-center">
                        <i class="pi pi-search cursor-pointer text-gray-300"></i>
                    </button>
                </div>

                <!-- Category -->
                <div class="text-sm text-gray-500 mb-1">{{ product.category }}</div>

                <!-- Image -->
                <div class="flex justify-center items-center my-2">
                    <img
                    :src="product.images ? product.images[ hoverIndex[idx] ?? 0 ] : product.image"
                    :alt="product.title"
                    class="w-36 h-36 object-contain transition-all cursor-pointer"
                    @click="goToProductDetail(product)"
                    />
                </div>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mb-2">
                    <span
                        v-for="(tag, i) in product.tags"
                        :key="i"
                        class="bg-gray-50 border border-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full"
                    >{{ tag }}</span>
                </div>

                <!-- Price, old price, discount -->
                <div class="flex items-center gap-3 mb-1">
                    <div class="flex items-baseline gap-2">
                        <span class="text-sm font-semibold text-gray-900">{{ formatPrice(product.price) }}</span>
                        <span v-if="product.oldPrice" class="text-sm text-gray-400 line-through">${{ product.oldPrice }}</span>
                    </div>
                    <span
                        v-if="product.discount"
                        class="text-white text-xs px-2 py-1 rounded-full bg-red-600"
                    >-{{ product.discount }}%</span>
                </div>

                <!-- Title -->
                <div class="text-gray-800 font-medium leading-5 mb-1 line-clamp-2 text-sm" style="font-size: 12px;">{{ product.title }}</div>

                <!-- Rating -->
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                        <span class="flex">
                            <div class="flex">
                                <i
                                    v-for="i in 5"
                                    :key="i"
                                    class="pi"
                                    :class="i <= Math.round(parseFloat(product.rating)) 
                                        ? 'pi-star-fill text-yellow-400' 
                                        : 'pi-star text-gray-300'" style="font-size: 12px;"
                                ></i>
                            </div>

                        </span>
                        <span class="text-gray-400 text-sm">({{ product.rating }})</span>
                    </div>
                </div>

                <!-- Button / Action -->
                <div class="mt-auto w-full flex items-center justify-center">
                    <button v-if="needsOptions(product)" @click="openOptions(product)" class="w-40 bg-green-50 cursor-pointer text-[#1b8057] font-semibold py-2 rounded-full flex items-center justify-center gap-2 hover:bg-green-700 transition hover:text-white"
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

                    <button v-else @click="addToCart(product)" :disabled="product.outOfStock" class="w-30 bg-green-50 cursor-pointer text-green-700 font-semibold py-2 rounded-full flex items-center justify-center gap-2 hover:bg-green-700 transition hover:text-white">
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

                <!-- Out of Stock -->
                <span v-if="product.outOfStock" class="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded">Out of Stock</span>
            </div>
            </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

interface Product {
    id: number
    title: string
    image: string
    images?: string[]
    category: string
    tags?: string[] 
    price: string
    oldPrice?: string | null
    discount?: number | null
    rating: string
    isFavorite: boolean
    outOfStock: boolean
    options?: any[]
}

const props = defineProps({
  products: {
    type: Array as () => Product[],
    default: () => []
  }
})

const startIndex = ref(0)
const currentProductsPerView = ref(1)

const hoverIndex = ref<number[]>(props.products.map(() => 0))
const hoveredProductIndex = ref<number | null>(null)

const router = useRouter()

const transformStyle = computed(() => {
    return `transform: translateX(-${startIndex.value * (100 / currentProductsPerView.value)}%)`
})

const updateProductsPerView = () => {
    const width = window.innerWidth
    if (width >= 1280) { // xl breakpoint
        currentProductsPerView.value = 6
    } else if (width >= 1024) { // lg breakpoint
        currentProductsPerView.value = 4
    } else if (width >= 768) { // md breakpoint
        currentProductsPerView.value = 3
    } else if (width >= 640) { // sm breakpoint
        currentProductsPerView.value = 2
    } else {
        currentProductsPerView.value = 1
    }
}

onMounted(() => {
    updateProductsPerView()
    window.addEventListener('resize', updateProductsPerView)
})

onUnmounted(() => {
    window.removeEventListener('resize', updateProductsPerView)
})

function toggleFavorite(product: Product) {
    product.isFavorite = !product.isFavorite
}

function refreshProduct(product: Product) {
    alert('Refresh product: ' + product.title)
}

function prevPage() {
    if (startIndex.value > 0) {
        startIndex.value--
    }
}

function nextPage() {
    if (startIndex.value < props.products.length - currentProductsPerView.value) {
        startIndex.value++
    }
}

function goToProductDetail(product: Product) {
    router.push({ name: 'ProductDetail', params: { id: product.id } });
    location.reload();
}

function formatPrice(price: string) {
    const match = price.match(/[\d,.]+/)    
    if (!match) return '$' + price
    return '$' + match[0]
}

function needsOptions(product: Product) {
    const hasMultipleTags = Array.isArray(product.tags) && product.tags.length > 1
    const priceRange = /–|-/.test(String(product.price))
    const hasMultipleOptions = (product.options && product.options.length > 1)
    return hasMultipleTags || priceRange || hasMultipleOptions
}

function addToCart(product: Product) {
    if (product.outOfStock) {
        alert('Product is out of stock')
        return  
    }
    alert('Added to cart: ' + product.title)
}

function openOptions(product: Product) {
    alert('Open options for: ' + product.title)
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
