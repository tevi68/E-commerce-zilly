<template>
    <div class="container mx-auto mt-10">
        <!-- Breadcrumbs -->
        <nav class="text-sm text-gray-500 mb-6">
            <router-link to="/" class="hover:underline">Home</router-link> >
            <span class="text-gray-700">Shop</span>
            <div class="border-b border-gray-300 pb-6 mb-6"></div>
        </nav>

        <!-- Mobile Filter Button -->
        <button class="lg:hidden flex items-center mb-4 bg-green-600 text-white px-4 py-2 rounded-lg" 
                @click="showFilterSidebar = !showFilterSidebar">
            <i class="pi pi-filter text-lg mr-2"></i>
            <span>Filter Products</span>
        </button>

        <div class="flex flex-col lg:flex-row gap-6 mt-15">
            <!-- Filter Sidebar -->
            <aside  :class="[ 'w-full lg:w-1/4 bg-white p-6 rounded-lg border border-gray-200 h-fit', 'lg:sticky lg:top-6', showFilterSidebar ? 'block' : 'hidden lg:block' ]">
                <!-- Close button for mobile -->
                <div class="flex justify-between items-center mb-4 lg:hidden">
                    <h2 class="text-lg font-semibold">Filters</h2>
                    <button @click="showFilterSidebar = false" class="p-2 text-gray-500 hover:text-gray-700">
                        <i class="pi pi-times text-xl"></i>
                    </button>
                </div>

                <!-- Categories Filter -->
                <div class="mb-6">
                    <h3 class="font-semibold text-lg text-gray-800 mb-4 border-b border-gray-300 pb-2">
                        <i class="pi pi-th-large text-green-600 mr-2"></i>Filter By Categories
                    </h3>
                    <ul>
                        <li v-for="(category, index) in displayedCategories" :key="index" class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" :value="category.name" v-model="selectedCategories">
                                <span class="ml-2 text-sm">{{ category.name }}</span>
                            </label>
                            <span class="text-xs text-gray-500">({{ category.count }})</span>
                        </li>
                        <li v-if="availableCategories.length > maxCategoriesToShow" class="text-green-600 cursor-pointer text-sm" @click="showAllCategories = !showAllCategories">
                            {{ showAllCategories ? '- Less' : '+ More' }}
                        </li>
                    </ul>
                </div>

                <!-- Color Filter -->
                <div class="mb-6">
                    <h3 class="font-semibold text-lg text-gray-800 mb-4 border-b border-gray-300 pb-2">
                        <i class="pi pi-palette text-green-600 mr-2"></i>Filter By Color
                    </h3>
                    <ul>
                        <li v-for="(color, index) in colors" :key="index" class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" :value="color.name" v-model="selectedColors">
                                <span class="ml-2 text-sm">{{ color.name }}</span>
                            </label>
                            <span class="text-xs text-gray-500">({{ color.count }})</span>
                        </li>
                    </ul>
                </div>

                <!-- Size Filter -->
                <div class="mb-6">
                    <h3 class="font-semibold text-lg text-gray-800 mb-4 border-b border-gray-300 pb-2">
                        <i class="pi pi-arrows-alt text-green-600 mr-2"></i>Filter By Size
                    </h3>
                    <ul>
                        <li v-for="(size, index) in sizes" :key="index" class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" :value="size.name" v-model="selectedSizes">
                                <span class="ml-2 text-sm">{{ size.name }}</span>
                            </label>
                            <span class="text-xs text-gray-500">({{ size.count }})</span>
                        </li>
                    </ul>
                </div>

                <!-- Weight Filter -->
                <div class="mb-6">
                    <h3 class="font-semibold text-lg text-gray-800 mb-4 border-b border-gray-300 pb-2">
                        <i class="pi pi-weight text-green-600 mr-2"></i>Filter By Weight
                    </h3>
                    <ul>
                        <li v-for="(weight, index) in availableWeights" :key="index" class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" :value="weight.name" v-model="selectedWeights">
                                <span class="ml-2 text-sm">{{ weight.name }}</span>
                            </label>
                            <span class="text-xs text-gray-500">({{ weight.count }})</span>
                        </li>
                    </ul>
                </div>

                <!-- Sale Filter -->
                <div class="mb-6">
                    <h3 class="font-semibold text-lg text-gray-800 mb-4 border-b border-gray-300 pb-2">
                        <i class="pi pi-percentage text-green-600 mr-2"></i>Filter By Sale
                    </h3>
                    <ul>
                        <li class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" v-model="onSaleFilter">
                                <span class="ml-2 text-sm">On Sale</span>
                            </label>
                        </li>
                        <li class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" v-model="regularFilter">
                                <span class="ml-2 text-sm">Regular</span>
                            </label>
                        </li>
                    </ul>
                </div>

                <!-- Rating Filter -->
                <div class="mb-6">
                    <h3 class="font-semibold text-lg text-gray-800 mb-4 border-b border-gray-300 pb-2">
                        <i class="pi pi-star text-green-600 mr-2"></i>Filter By Rating
                    </h3>
                    <ul>
                        <li v-for="n in 5" :key="n" class="flex items-center justify-between mb-2 text-gray-700">
                            <label class="flex items-center cursor-pointer">
                                <input type="checkbox" class="form-checkbox h-4 w-4 text-green-600 rounded" :value="n" v-model="selectedRatings">
                                <span class="ml-2 flex text-yellow-400">
                                    <i v-for="i in 5" :key="i" class="pi" :class="i <= n ? 'pi-star-fill' : 'pi-star'" style="font-size: 13px;"></i>
                                </span>
                            </label>
                            <span class="text-xs text-gray-500">(10)</span>
                        </li>
                    </ul>
                </div>

                <!-- Apply Filters Button (Mobile Only) -->
                <div class="lg:hidden mt-6 pt-4 border-t border-gray-200">
                    <button 
                        @click="showFilterSidebar = false" 
                        class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold"
                    >
                        Apply Filters
                    </button>
                </div>
            </aside>

            <!-- Product Grid -->
            <main class="flex-1">
                <!-- Toolbar -->
                <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
                    <!-- Layout Buttons -->
                    <div class="flex items-center gap-2 mb-3 sm:mb-0">
                        <button class="p-3 bg-white border border-gray-200 cursor-pointer rounded text-gray-600 hover:bg-red-100"
                            :class="{'text-green-600 bg-gray-100': layout === 'grid'}"
                            @click="layout = 'grid'">
                            <i class="pi pi-th-large text-gray-600"></i>
                        </button>
                        <button class="p-3 bg-white border border-gray-200 cursor-pointer rounded text-gray-600 hover:bg-red-100"
                            :class="{'text-green-600 bg-gray-100': layout === 'list'}"
                            @click="layout = 'list'">
                            <i class="pi pi-list text-gray-600"></i>
                        </button>
                        <button class="p-3 bg-white border border-gray-200 cursor-pointer rounded text-gray-600 hover:bg-red-100"
                            :class="{'text-green-600 bg-gray-100': layout === 'table'}"
                            @click="layout = 'table'">
                            <i class="pi pi-table text-gray-600"></i>
                        </button>
                        <button class="p-3 bg-white border border-gray-200 cursor-pointer rounded text-gray-600 hover:bg-red-100"
                            :class="{'text-green-600 bg-gray-100': layout === 'bars'}"
                            @click="layout = 'bars'">
                            <i class="pi pi-bars text-gray-600"></i>
                        </button>
                    </div>

                    <!-- Showing Results + Sorting -->
                    <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span class="text-sm text-gray-400 font-semibold">
                            Showing {{ startIndex }}-{{ endIndex }} of {{ totalProductsCount }} results
                        </span>
                        <select
                            class="bg-white border border-gray-300 rounded p-2 text-sm text-gray-700 focus:ring-green-500 focus:border-green-500">
                            <option>Default Sorting</option>
                            <option>Sort by popularity</option>
                            <option>Sort by average rating</option>
                            <option>Sort by latest</option>
                            <option>Sort by price: low to high</option>
                            <option>Sort by price: high to low</option>
                        </select>
                    </div>
                </div>


                <div v-if="isLoading" class="fixed inset-0 flex items-center justify-center bg-white bg-opacity-90 z-50">
                    <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600 border-opacity-80"></div>
                </div>  

                <div 
                    v-if="displayedProducts.length > 0"
                    :class="{
                        'grid': layout === 'grid',
                        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4': layout === 'grid',
                        'grid-cols-1 gap-4': layout === 'list' || layout === 'table' || layout === 'bars'
                    }"
                >
                    <div v-for="product in displayedProducts" :key="product.id" class="bg-white rounded-xl border border-gray-200 p-4 relative group"
                        @mouseenter="hoveredProductId = product.id"
                        @mouseleave="hoveredProductId = null"
                    >
                        <div class="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                            <button class="w-8 h-8 flex items-center justify-center" @click="addToWishlist(product)" v-tooltip.top="'Add to Wishlist'">
                                <i class="pi pi-heart text-gray-400 cursor-pointer" :class="{'text-red-500': store.wishlist.has(product.id)}"></i>
                            </button>
                            <button class="w-8 h-8 flex items-center justify-center" v-tooltip.top="'Quick View'"><i class="pi pi-search text-gray-400 cursor-pointer"></i></button>
                            <button class="w-8 h-8 flex items-center justify-center" v-tooltip.top="'Compare'"><i class="pi pi-refresh text-gray-400 cursor-pointer"></i></button>
                        </div>
                        <router-link :to="`/product/${product.id}`">
                            <div class="relative mb-4">
                                <!-- ✅ Show only if onShop:true and has image -->
                                <template v-if="canShowImageInShop(product) && getPrimaryImage(product)">
                                    <img :src="getPrimaryImage(product) ?? ''" 
                                        :alt="product.title" 
                                        class="w-full h-40 object-contain rounded-lg mb-2"
                                    >
                                </template>
                                <template v-else>
                                    <div class="w-full h-40 flex items-center justify-center bg-gray-100 rounded-lg mb-2 text-gray-400">
                                        <span class="text-sm">No image</span>
                                    </div>
                                </template>
                                <span v-if="product.discount !== null && product.discount > 0" class="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">-{{ product.discount }}%</span>
                            </div>
                        </router-link>
                        <div class="flex justify-between items-center mb-1">
                            <span class="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">{{ product.category }}</span>
                            <div class="flex items-center space-x-1" v-if="product.tags && product.tags.length > 0">
                                <span v-for="(tag, tagIndex) in product.tags" :key="tagIndex" class="border-gray-200 border p-1 cursor-pointer text-gray-700 text-xs px-2 py-1 rounded-full hover:border-gray-500" v-tooltip.top="tag">{{ tag }}</span>
                            </div>
                        </div>
                        <h4 class="font-semibold text-sm text-gray-800 mb-2 mt-2">{{ product.title }}</h4>
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-black font-bold text-sm">${{ product.price }}</span>
                            <div class="flex items-center text-yellow-400 text-base">
                                <i v-for="i in 5" :key="i" class="pi" :class="i <= Math.round(parseFloat(product.rating)) ? 'pi-star-fill' : 'pi-star'" style="font-size: 13px;"></i>
                                <span class="text-gray-500 text-sm ml-1">({{ parseFloat(product.rating).toFixed(2) }})</span>
                            </div>
                        </div>
                        <div class="flex items-center justify-center">
                            <button 
                                @click="handleAddToCartClick(product)"
                                class="w-30 py-1 rounded-full transition text-sm font-semibold flex items-center justify-center gap-2"
                                :class="[product.tags && product.tags.length > 0 ? 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white cursor-pointer' : 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white cursor-pointer']"
                            >
                                <span v-if="product.tags && product.tags.length > 0" class="text-sm">Select options</span>
                                <template v-else>
                                    <svg 
                                        viewBox="0 0 576 512" 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        class="w-4 h-4 mr-2"
                                        fill="currentColor"
                                    >
                                        <path d="M560 192l-101.6 .002l-93.11-179.1c-6.062-11.72-20.61-16.37-32.36-10.22c-11.78 6.094-16.34 20.59-10.22 32.34l81.61 156.9H171.7l81.61-156.9C259.4 23.32 254.9 8.822 243.1 2.728C231.3-3.397 216.8 1.228 210.7 12.95l-93.11 179.1L16 192c-8.836 0-16 7.164-16 15.1v32c0 8.836 7.164 15.1 16 15.1h23.11l45.75 205.9C91.37 491.2 117.3 512 147.3 512h281.3c29.1 0 55.97-20.83 62.48-50.12l45.75-205.9H560c8.838 0 16-7.164 16-15.1v-32C576 199.2 568.8 192 560 192zM192 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.166-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432zM304 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.165-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432zM416 432c0 8.834-7.166 15.1-16 15.1c-8.832 0-16-7.166-16-15.1V304c0-8.834 7.168-15.1 16-15.1c8.834 0 16 7.166 16 15.1V432z"/>
                                    </svg>
                                    <span class="text-sm">Add to cart</span>
                                </template>
                            </button>
                        </div>
                    </div>
                </div>

                <div v-if="displayedProducts.length === 0 && !isLoading" class="py-50">
                    <div class="p-1 flex flex-col justify-center items-center">
                        <img src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/plugins/shopbuilder-pro/assets/images/empty-cart.jpg" alt="Empty Cart" class="w-50 h-auto mb-4 bg-gray-100 p-1">
                    </div>
                    <div class="text-center text-gray-500 text-lg mt-4">
                        No products in the Shop
                    </div>
                    <div class="p-1 flex flex-col justify-center items-center">
                        <router-link to="/shop" class="bg-green-600 text-white px-4 py-2 mt-4 rounded-full hover:bg-green-700">Refresh Page</router-link>
                    </div>
                </div>

                <!-- Load More -->
                <div class="text-center mt-8">
                    <button v-if="currentPage < totalPages" @click="loadMore" class="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition">Load More</button>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { products as allProducts } from '../views/store/FeatProductStore'
import { useCartStore } from '../store/cart'
import { useToast } from 'primevue/usetoast'
import { useRouter } from 'vue-router'

const store = useCartStore()
const toast = useToast()
const router = useRouter()

// Mobile filter sidebar state
const showFilterSidebar = ref(false)

// Filter states
const selectedCategories = ref<string[]>([])
const showAllCategories = ref(false)
const maxCategoriesToShow = 5 // Adjust as needed
const selectedColors = ref<string[]>([]) // Still dummy for now, as no color data in products
const selectedSizes = ref<string[]>([])
const selectedWeights = ref<string[]>([])
const onSaleFilter = ref(false)
const regularFilter = ref(false)
const selectedRatings = ref<number[]>([])

const hoveredProductId = ref<number | null>(null)


const currentPage = ref(1)
const productsPerPage = 16
const sortBy = ref('Default Sorting')
const layout = ref('grid')
const isLoading = ref(false)

watch([selectedCategories, selectedColors, selectedSizes, selectedWeights, onSaleFilter, regularFilter, selectedRatings, sortBy], () => {
    isLoading.value = true
    setTimeout(() => {
        isLoading.value = false
    }, 500) // Simulate loading time
}, { immediate: false })

const availableCategories = computed(() => {
    const categoryCounts: { [key: string]: number } = {}
    allProducts.forEach(p => {
        categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1
    })
    return Object.entries(categoryCounts).map(([name, count]) => ({ name, count }))
})

const displayedCategories = computed(() => {
      return showAllCategories.value ? availableCategories.value : availableCategories.value.slice(0, maxCategoriesToShow)
})

const availableWeights = computed(() => {
    const weightCounts: { [key: string]: number } = {}
    allProducts.forEach(p => {
        p.tags?.forEach(tag => {
            if (tag.endsWith('gm') || tag.endsWith('kg') || tag.endsWith('ml')) {
                weightCounts[tag] = (weightCounts[tag] || 0) + 1
        }
        })
    })
    return Object.entries(weightCounts).map(([name, count]) => ({ name, count }))
})

// Placeholder for colors and sizes until data is available in FeatProductStore.ts
const colors = ref([
    { name: 'Black', count: 3 },
    { name: 'Green', count: 2 },
    { name: 'Grey', count: 5 },
    { name: 'Blue', count: 4 },
    { name: 'Red', count: 6 }
])
const sizes = ref([
    { name: 'M', count: 3 },
    { name: 'S', count: 2 },
    { name: 'L', count: 4 },
    { name: 'XL', count: 5 }
])

const filteredProducts = computed(() => {
    let productsToShow = [...allProducts]
    
    productsToShow = productsToShow.filter(p => p.onShop !== false)

    // Category Filter
    if (selectedCategories.value.length > 0) {
        productsToShow = productsToShow.filter(p => selectedCategories.value.includes(p.category))
    }

    // Weight Filter (using tags)
    if (selectedWeights.value.length > 0) {
        productsToShow = productsToShow.filter(p => p.tags?.some(tag => selectedWeights.value.includes(tag)))
    }

    // Sale Filter
    if (onSaleFilter.value && !regularFilter.value) {
        productsToShow = productsToShow.filter(p => p.discount !== null && p.discount > 0)
    } else if (regularFilter.value && !onSaleFilter.value) {
        productsToShow = productsToShow.filter(p => p.discount === null || p.discount === 0)
    }

    // Rating Filter
    if (selectedRatings.value.length > 0) {
        productsToShow = productsToShow.filter(p => {
        const productRating = Math.round(parseFloat(p.rating))
        return selectedRatings.value.includes(productRating)
        })
    }

    // Sorting
    if (sortBy.value === 'Sort by popularity') {
        // No direct popularity data, so using a dummy sort for now
        productsToShow.sort((a, b) => a.id - b.id) // Placeholder
    } else if (sortBy.value === 'Sort by average rating') {
        productsToShow.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
    } else if (sortBy.value === 'Sort by latest') {
        productsToShow.sort((a, b) => b.id - a.id) // Assuming higher ID means newer
    } else if (sortBy.value === 'Sort by price: low to high') {
        productsToShow.sort((a, b) => getMinPrice(a.price) - getMinPrice(b.price))
    } else if (sortBy.value === 'Sort by price: high to low') {
        productsToShow.sort((a, b) => getMinPrice(b.price) - getMinPrice(a.price))
    }
    return productsToShow
})

const getMinPrice = (priceString: string): number => {
    const matches = priceString.match(/[$]?([\d,.]+)/g)
    if (matches) {
        const prices = matches.map(s => parseFloat(s.replace(/[^\d.]/g, '')))
        return Math.min(...prices)
    }
    return 0
}

const displayedProducts = computed(() => {
    const start = (currentPage.value - 1) * productsPerPage
    const end = start + productsPerPage
    return filteredProducts.value.slice(start, end)
})

const totalProductsCount = computed(() => filteredProducts.value.length)
const startIndex = computed(() => (currentPage.value - 1) * productsPerPage + 1)
const endIndex = computed(() => Math.min(currentPage.value * productsPerPage, totalProductsCount.value))

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / productsPerPage))

const loadMore = () => {
    if (currentPage.value < totalPages.value) {
        currentPage.value++
    }
}

const handleAddToCartClick = (product: any) => {
    if (product.tags && product.tags.length > 0) {
        router.push(`/product/${product.id}`)
    } else {
        store.addItem({
            id: product.id,
            title: product.title,
            image: product.image,
            qty: 1,
            price: parseFloat(String((product.price as any)).toString().match(/[\d.]+/g)?.[0] || '0')
        })
        toast.add({ severity: 'success', summary: 'Success', detail: `added to cart`, life: 3000 })
    }
}

const addToWishlist = (product: any) => {
    if (!product) return
    if (store.wishlist.has(product.id)) {
        store.removeFromWishlist(product.id)
        toast.add({ severity: 'info', summary: 'Removed', detail: `removed from wishlist`, life: 3000 })
    } else {
        store.addToWishlist(product.id)
        toast.add({ severity: 'success', summary: 'Success', detail: `added to wishlist`, life: 3000 })
    }
}

// returns first available image or null
function getPrimaryImage(product: any): string | null {
    if (!product) return null
    if (Array.isArray(product.images) && product.images.length > 0) return product.images[0]
    if (product.image) return product.image
    return null
}

// show image in Shop view only if onShop is true and an image exists
function canShowImageInShop(product: any): boolean {
    if (!product) return false
    const allowed = product.onShop === true
    const hasImage = !!getPrimaryImage(product)
    return allowed && hasImage
}
</script>

<style scoped>
.form-checkbox:checked {
    background-color: #10B981; /* green-600 */
    border-color: #10B981;
}
</style>