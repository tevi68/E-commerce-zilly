<template>
  <div class="container mx-auto m-6">
    <!-- Breadcrumbs -->
    <nav class="text-sm text-gray-500 mb-6">
        <router-link to="/" class="hover:underline">Home</router-link> >
        <router-link to="/" class="hover:underline">Products</router-link> >
      <span v-if="product" class="text-gray-700">{{ product.title }}</span>
    </nav>

    <div v-if="product" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Product Images -->
      <div class="lg:col-span-1">
        <div class="mb-4 border border-gray-200 rounded-lg overflow-hidden">
          <img
            :src="mainImage"
            :alt="product.title"
            class="w-full h-auto object-contain"
          />
        </div>
        <div class="flex gap-2 overflow-x-auto pb-2 lg:block">
          <img
            v-for="(img, index) in product.images"
            :key="index"
            :src="img"
            :alt="`Product Thumbnail ${index + 1}`"
            class="w-full h-auto object-contain border rounded-lg cursor-pointer"
            :class="{'border-green-500': mainImage === img, 'mb-4 border border-gray-200 rounded-lg overflow-hidden mt-3': mainImage !== img}"
            @click="updateMainImage(img)"
          />
        </div>
      </div>

      <!-- Product Details -->
      <div class="lg:col-span-1">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ product.title }}</h1>
        <div class="flex items-center mb-4">
          <div class="flex text-yellow-400">
            <i v-for="i in 5" :key="i" class="pi" :class="i <= Math.round(parseFloat(product.rating)) ? 'pi-star-fill' : 'pi-star'"></i>
          </div>
          <span class="ml-2 text-gray-500 text-sm">(0 Customer Reviews)</span>
        </div>

        <p class="text-gray-700 mb-4">
          Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac
          turpis egestas Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor.
        </p>
        <ul class="list-disc list-inside text-gray-700 mb-6">
          <li>Pellentesque habitant tristique senectus</li>
          <li>Turpis egestaVestibulum tortor quam</li>
          <li>Eugiat vitae ultricies eget tempor</li>
        </ul>

        <div class="text-3xl font-bold text-green-600 mb-6">{{ product.price }}</div>

        <div class="flex items-center text-green-500 mb-6">
          <i class="pi pi-check-circle mr-2" v-if="!product.outOfStock"></i>
          <span v-if="!product.outOfStock">In stock</span>
          <span v-else class="text-red-500">Out of Stock</span>
        </div>

        <div class="flex items-center mb-6" v-if="product.tags && product.tags.length > 0">
          <span class="font-semibold text-gray-700 mr-2">Weight :</span>
          <div class="flex gap-2">
            <button
              v-for="(tag, i) in product.tags"
              :key="i"
              class="px-4 py-2 border rounded-full text-sm"
              :class="selectedTag === tag ? 'bg-green-600 text-white border-green-600' : 'border-gray-300 hover:bg-green-50'"
              @click="selectTag(tag)"
            >{{ tag }}</button>
          </div>
        </div>

        <div class="lg:flex items-center gap-4 mb-8 hidden">
          <!-- desktop action area stays on lg+ only -->
          <div class="flex items-center border border-gray-300 rounded-full">
            <button class="px-4 py-2 hover:bg-gray-100 rounded-l-full" @click="decreaseQty"><i class="pi pi-minus"></i></button>
            <input type="text" :value="quantity" class="w-12 text-center border-x border-gray-300 py-2 focus:outline-none" readonly />
            <button class="px-4 py-2 hover:bg-gray-100 rounded-r-full" @click="increaseQty"><i class="pi pi-plus"></i></button>
          </div>
          <button
            class="px-6 py-3 rounded-full flex items-center gap-2"
            :class="canAddToCart ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'"
            :disabled="!canAddToCart"
            @click="addToCart"
          >
            <i class="pi pi-shopping-bag"></i>
            <span>Add to cart</span>
          </button>
          <button class="border border-green-600 text-green-600 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-green-600 hover:text-white">
            <i class="pi pi-bolt"></i>
            <span>Buy Now</span>
          </button>
        </div>

        <!-- mobile sticky buy bar -->
        <div v-if="product" class="fixed left-0 right-0 bottom-0 bg-white border-t p-3 flex items-center justify-between gap-3 lg:hidden z-50">
          <div class="flex items-center gap-2">
            <button class="p-2 bg-gray-100 rounded-full" @click="decreaseQty" aria-label="Decrease quantity"><i class="pi pi-minus"></i></button>
            <div class="px-3 py-2 border rounded text-center min-w-[48px]">{{ quantity }}</div>
            <button class="p-2 bg-gray-100 rounded-full" @click="increaseQty" aria-label="Increase quantity"><i class="pi pi-plus"></i></button>
          </div>
          <button
            class="flex-1 ml-2 px-4 py-3 rounded-full bg-green-600 text-white font-semibold text-center"
            :class="!canAddToCart ? 'opacity-50 pointer-events-none' : ''"
            @click="addToCart"
          >
            <i class="pi pi-shopping-bag mr-2"></i> Add to cart
          </button>
        </div>

        <div class="border-t border-b border-gray-200 py-6 mb-8 text-sm flex flex-wrap gap-x-6 gap-y-2">
            <div class="flex items-center gap-1">
                <span class="font-semibold text-gray-700">SKU:</span>
                <span class="text-gray-500">BG-1043</span>
            </div>
            <div class="flex items-center gap-1">
                <span class="font-semibold text-gray-700">Category:</span>
                <span class="text-gray-500">{{ product.category }}</span>
            </div>
            <div class="flex items-center gap-1">
                <span class="font-semibold text-gray-700">Tags:</span>
                <span class="text-gray-500">{{ product.tags.join(', ') }}</span>
            </div>
            <div class="flex items-center gap-1">
                <span class="font-semibold text-gray-700">MFG:</span>
                <span class="text-gray-500">10/02/2025</span>
            </div>
        </div>
        <div class="flex items-center gap-4 mb-8 text-gray-500">
          <button 
            class="flex items-center gap-1 hover:text-green-600"
            :class="{'text-red-500': isInWishlist, 'cursor-not-allowed': isLoadingWishlist}"
            :disabled="isLoadingWishlist"
            @click="toggleWishlist"
          >
            <i v-if="isLoadingWishlist" class="pi pi-spin pi-spinner"></i>
            <i v-else class="pi pi-heart"></i>
            <span v-if="isInWishlist">Remove From Wishlist</span>
            <span v-else>Add To Wishlist</span>
          </button>
          <span class="text-gray-500">|</span>
          <button class="flex items-center gap-1 hover:text-green-600"><i class="pi pi-refresh"></i> Add To Compare</button>
        </div>



        <div class="flex items-center gap-4 text-gray-500 text-lg">
          <span class="font-semibold text-gray-700">Share:</span>
          <a href="#" class="hover:text-green-600"><i class="pi pi-facebook"></i></a>
          <a href="#" class="hover:text-green-600"><i class="pi pi-twitter"></i></a>
          <a href="#" class="hover:text-green-600"><i class="pi pi-linkedin"></i></a>
          <a href="#" class="hover:text-green-600"><i class="pi pi-pinterest"></i></a>
          <a href="#" class="hover:text-green-600"><i class="pi pi-whatsapp"></i></a>
        </div>
      </div>
      <!-- Side Info -->
      <div class="lg:col-span-1 w-full">
        <div class="lg:sticky lg:top-15">
          
          <div class="bg-[#f7f7f7] border border-gray-200 rounded-lg p-6 mb-6">
              <div class="flex items-start mb-4">
                  <img src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/shipping_car.svg" alt="Shipping Icon" class="w-8 h-8 mr-3">
                  <div>
                    <div class="font-semibold text-gray-900">Free worldwide shipping on all orders</div>
                    <div class="text-gray-500 text-sm">over $100</div>
                  </div>
              </div>
              <div class="flex items-start mb-4">
                  <img src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/bean.svg" alt="Organic Icon" class="w-8 h-8 mr-3">
                  <div>
                    <div class="font-semibold text-gray-900">Guaranteed 100% Organic from natural</div>
                    <div class="text-gray-500 text-sm">farmas</div>
                  </div>
              </div>
              <div class="flex items-start">
                  <img src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/round_arrow.svg" alt="Return Icon" class="w-8 h-8 mr-3">
                  <div>
                    <div class="font-semibold text-gray-900">1 Day Returns if you change your mind</div>
                  </div>
              </div>
          </div>

          <div class="border border-gray-200 rounded-lg p-6">
              <h3 class="font-bold text-gray-900 text-lg mb-4">Guaranteed Safe Checkout</h3>
              <div class="flex items-center">
                <img src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/product_payment_logo.svg" alt="Payment methods" class="h-6 w-auto" />
              </div>
          </div>

        </div>
      </div>

      <MiniCartDrawer />
    </div>

    <div v-else class="text-center py-10">
      <p class="text-gray-600 text-lg">Product not found.</p>
    </div>

    <!-- Description, Additional Information, Reviews Tabs -->
    <div v-if="product" class="mt-12">
      <div class="flex border-b border-gray-200 mb-6">
        <button
          @click="activeTab = 'description'"
          :class="{'bg-green-600 text-white': activeTab === 'description', 'bg-gray-200 text-gray-700': activeTab !== 'description'}"
          class="px-6 py-3 rounded-t-lg font-semibold text-sm mr-2"
        >
          Description
        </button>
        <button
          @click="activeTab = 'additional'"
          :class="{'bg-green-600 text-white': activeTab === 'additional', 'bg-gray-200 text-gray-700': activeTab !== 'additional'}"
          class="px-6 py-3 rounded-t-lg font-semibold text-sm mr-2"
        >
          Additional information
        </button>
        <button
          @click="activeTab = 'reviews'"
          :class="{'bg-green-600 text-white': activeTab === 'reviews', 'bg-gray-200 text-gray-700': activeTab !== 'reviews'}"
          class="px-6 py-3 rounded-t-lg font-semibold text-sm"
        >
          Reviews
        </button>
      </div>

      <div class="p-6 border border-gray-200 rounded-lg">
        <div v-if="activeTab === 'description'">
          <h3 class="text-xl font-bold text-gray-900 mb-4">Product Description</h3>
          <p class="text-gray-700 leading-relaxed">
            Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. libero sit amet quam egestas
            semper. Aenean ultricies mi vitae est. Mauris placerat eleifend leo.ea commodo consat. Duis aute irure dolor in reprehenderit n voluptate velitesse cillum dolore euy elit ale ruin irure dolor.uis aute irure
            dolor in reprehenderit n voluptate velit esse cillum,
          </p>
        </div>

        <div v-if="activeTab === 'additional'">
          <h3 class="text-xl font-bold text-gray-900 mb-4">Additional Information</h3>
          <p class="text-gray-700 leading-relaxed">
            Here you can find more detailed information about the product, such as dimensions, weight, materials, and other specifications.
          </p>
          <ul class="list-disc list-inside text-gray-700 mt-4">
            <li><strong>Weight:</strong> 500g</li>
            <li><strong>Dimensions:</strong> 10cm x 10cm x 15cm</li>
            <li><strong>Material:</strong> Organic Yogurt</li>
            <li><strong>Origin:</strong> Local Farms</li>
          </ul>
        </div>

        <div v-if="activeTab === 'reviews'">
          <h3 class="text-xl font-bold text-gray-900 mb-4">Customer Reviews</h3>
          <p class="text-gray-600 mb-4">There are no reviews yet.</p>

          <h4 class="text-lg font-bold text-gray-900 mb-2">Be the first to review "<span v-if="product">{{ product.title }}</span>"</h4>
          <p class="text-gray-500 text-sm mb-4">Your email address will not be published. Required fields are marked <span class="text-red-500">*</span></p>

          <form class="space-y-4">
            <div>
              <label class="block text-gray-700 font-semibold mb-2">Your Rating <span class="text-red-500">*</span></label>
              <div class="flex text-yellow-400 text-2xl">
                <i v-for="i in 5" :key="i" class="pi pi-star cursor-pointer" @click="setRating(i)" :class="{'pi-star-fill': i <= reviewRating}"></i>
              </div>
            </div>

            <div>
              <label for="review" class="block text-gray-700 font-semibold mb-2">Your Review <span class="text-red-500">*</span></label>
              <textarea id="review" rows="6" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Your Review *" v-model="reviewText"></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="name" class="block text-gray-700 font-semibold mb-2">Name <span class="text-red-500">*</span></label>
                <input type="text" id="name" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Name *" v-model="reviewerName">
              </div>
              <div>
                <label for="email" class="block text-gray-700 font-semibold mb-2">Email <span class="text-red-500">*</span></label>
                <input type="email" id="email" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Email *" v-model="reviewerEmail">
              </div>
            </div>

            <div class="flex items-center">
              <input type="checkbox" id="save-info" class="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded" v-model="saveInfo">
              <label for="save-info" class="ml-2 block text-gray-700">Save my name, email, and website in this browser for the next time I comment.</label>
            </div>

            <button type="submit" class="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">Submit</button>
          </form>
        </div>
      </div>
    </div>

    <!-- Related Products Section -->
    <RelatedProducts :products="relatedProducts" />

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../views/store/FeatProductStore'

import { useCartStore } from '../store/cart'
import MiniCartDrawer from '../components/MiniCartDrawer.vue'
import RelatedProducts from '../components/RelatedProducts.vue'
import { useToast } from 'primevue/usetoast'

const route = useRoute()
const productId = Number(route.params.id) 
const store = useCartStore()
const toast = useToast()

const product = computed(() => {
  const foundProduct = products.find(p => p.id === productId)
  return foundProduct
})
const mainImage = ref('')

watch(product, (p) => {
  mainImage.value = p?.image || p?.images?.[0] || ''
}, { immediate: true })

const updateMainImage = (imageSrc: string) => {
  mainImage.value = imageSrc
}

// Add-to-cart reactive state
const selectedTag = ref<string | null>(null)
const quantity = ref<number>(1)

const selectTag = (tag: string) => {
  selectedTag.value = tag
}

const canAddToCart = computed(() => {
  if (!product.value) return false
  const requiresTag = Array.isArray(product.value.tags) && product.value.tags.length > 0
  return !requiresTag || !!selectedTag.value
})

const increaseQty = () => { quantity.value += 1 }
const decreaseQty = () => { if (quantity.value > 1) quantity.value -= 1 }

const addToCart = () => {
  if (!canAddToCart.value || !product.value) return
  store.addItem({
    id: product.value.id,
    title: product.value.title,
    image: product.value.image,
    tag: selectedTag.value || undefined,
    qty: quantity.value,
    price: parseFloat(String((product.value.price as any)).toString().match(/[\d.]+/g)?.[0] || '0')
  })
  toast.add({ severity: 'success', summary: 'Success', detail: `${product.value.title} added to cart`, life: 3000 })
}

const isLoadingWishlist = ref(false)
const isInWishlist = computed(() => product.value ? store.wishlist.has(product.value.id) : false)

const toggleWishlist = () => {
  if (!product.value || isLoadingWishlist.value) return

  isLoadingWishlist.value = true

  setTimeout(() => {
    if (isInWishlist.value) {
      store.removeFromWishlist(product.value!.id)
      toast.add({ severity: 'info', summary: 'Removed', detail: `removed from wishlist`, life: 3000 })
    } else {
      store.addToWishlist(product.value!.id)
      toast.add({ severity: 'success', summary: 'Success', detail: `added to wishlist`, life: 3000 })
    }
    isLoadingWishlist.value = false
  }, 600)
}

const activeTab = ref('description')
const reviewRating = ref(0)
const reviewText = ref('')
const reviewerName = ref('')
const reviewerEmail = ref('')
const saveInfo = ref(false)

const setRating = (rating: number) => {
  reviewRating.value = rating
}

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products.filter(p => p.id !== product.value!.id).slice(0, 6)
})
</script>

<style scoped>

</style>
