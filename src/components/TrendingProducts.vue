<template>
    <div class="container mx-auto mt-8">
        <div class="flex justify-between items-center mb-8">
            <h1 class="text-xl font-bold text-gray-800">Trending Products</h1>
            <router-link 
                to="/shop" 
                class="border border-gray-200 cursor-pointer hover:bg-green-100 text-gray-500 font-medium py-2 px-4 rounded-lg transition-colors"
            >
                See More <i class="pi pi-angle-right"></i>
            </router-link>

        </div>


        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <!-- Product Card -->
            <div v-for="product in products" :key="product.id" class="rounded-lg border-gray-200 border p-6 overflow-hidden group relative flex">
                <!-- Image Container -->
                <div class="w-full flex items-center justify-center mb-4">
                    <img 
                        :src="product.image" 
                        :alt="product.title" 
                        class="h-22 object-contain"
                    />
                </div>

                <!-- Info -->
                <div class="w-2/3 p-3 relative flex flex-col justify-center">
                    <span
                        v-if="product.discount"
                        class="absolute -top-3 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded"
                    >
                        {{ product.discount }}% OFF
                    </span>

                    <span class="text-sm font-semibold text-gray-500" style="font-size: 12px;">{{ product.category }}</span>
                    <div class="flex items-center justify-between mt-1">
                        <p class="text-sm font-bold">${{ product.price }}</p>
                    </div>
                    <p class="text-gray-700 mt-1 font-semibold line-clamp-2 text-sm" style="font-size: 14px;">{{ product.title }}</p>

                    <div class="flex items-center mt-2">
                        <div class="flex text-yellow-400 text-sm">
                            <i class="pi pi-star-fill" v-for="i in 5" :key="i" style="font-size: 12px;"></i>
                        </div>
                        <span class="text-gray-500 text-xs ml-1">({{ product.rating }})</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const products = [
    {
        id: 1,
        category: 'Vegetables',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png',
        price: '30.00 – 38.00',
        discount: 16,
        title: 'Russet Idaho Potatoes Fresh Premium Fruit and Produce',
        rating: '5.00'
    },
    {
        id: 2,
        category: 'Desserts',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/milk_2.png',
        price: '25.00 – 30.00',
        discount: 44,
        title: 'Aptamil Gold+ ProNutra Biotik Stage 1 Infant...',
        rating: '5.00'
    },
    {
        id: 3,
        category: 'Fresh Fruits',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/fruit_5.png',
        price: '52.00',
        discount: 7,
        title: 'Maxican Nature’s Sweet Bounty Fresh Organic Giant Papaya',
        rating: '5.00'
    },
    {
        id: 4,
        category: 'Vegetables',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/veg_5.png',
        price: '3.00 – 8.00',
        title: 'Whole Foods Market, Organic Trimmed Green Peas',
        rating: '5.00'
    },
    {
        id: 5,
        category: 'Drink',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/juice_2ss.png',
        price: '25.00 – 30.00',
        discount: 44,
        title: 'Aptamil Gold+ ProNutra Biotik Stage 1 Infant...',
        rating: '5.00'
    },
    {
        id: 6,
        category: 'Beverages',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/toys_4.png',
        price: '15.00 – 20.00',
        title: 'Coca-Cola Classic Soft Drink',
        rating: '4.50'
    },
    {
        id: 7,
        category: 'Snacks',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/juice_5.png',
        price: '10.00 – 15.00',
        title: 'Lays Classic Potato Chips',
        rating: '4.00'
    },
    {
        id: 8,
        category: 'Bakery',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/veg_4.png',
        price: '5.00 – 10.00',
        title: 'Freshly Baked Whole Wheat Bread',
        rating: '4.80'
    }
]
</script>
