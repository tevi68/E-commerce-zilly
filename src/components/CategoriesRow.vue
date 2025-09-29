<template>
    <div class="w-full bg-white mt-6">
        <div class="container mx-auto">
            <ul class="flex items-center justify-between gap-6 overflow-x-auto custom-scrollbar">
                <li v-for="(c, idx) in categories" :key="c.name" class="flex items-center gap-3 shrink-0">
                    <div class="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center ring-1 ring-green-100">
                        <img :src="c.icon" :alt="c.name" class="w-8 h-8 object-contain" />
                    </div>
                    <div>
                        <p class="text-gray-900 font-semibold leading-5">{{ c.name }}</p>
                        <p class="text-xs text-gray-500">{{ c.count }} Products</p>
                    </div>
                    <span v-if="idx !== categories.length - 1" class="ml-4 text-gray-300">⋮</span>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
const categories = [
    { name: 'Vegetables', count: 6, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/vegetables-1.svg' },
    { name: 'Fresh Fruits', count: 8, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg' },
    { name: 'Desserts', count: 9, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/beverage-01.svg' },
    { name: 'Drinks & Juice', count: 6, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fish-01.svg' },
    { name: 'Fish & Meats', count: 6, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/meat-01.svg' },
    { name: 'Pets & Animals', count: 4, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/toys-01.svg' },
    { name: 'Beverage', count: 8, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/beverage-01.svg' },
    { name: 'Beverage', count: 8, icon: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/beverage-01.svg' },
]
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