<template>
    <nav class="hidden md:block sticky top-0 z-40 mt-3">
        <div class="container mx-auto px-6 flex items-center justify-between">
            <!-- Navigation container -->
            <div class="bg-gray-100 border border-gray-200 rounded-l-lg rounded-r-none px-6 py-2 h-15 flex-grow flex flex-col sm:flex-row justify-between items-center overflow-visible">
                <div class="flex items-center gap-6 text-sm flex-wrap justify-center sm:justify-start">
                    <router-link to="/" class="text-gray-600 hover:text-green-700 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/' }">Home</router-link>
                    <router-link to="/pages" class="text-gray-600 hover:text-green-600 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/pages' }">Pages</router-link>
                    <router-link to="/shop" class="text-gray-600 hover:text-green-600 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/shop' }">Shop</router-link>
                    <router-link to="/vendor" class="text-gray-600 hover:text-green-600 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/vendor' }">Vendor</router-link>
                    <router-link to="/elements" class="text-gray-600 hover:text-green-600 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/elements' }">Elements</router-link>
                    <router-link to="/blog" class="text-gray-600 hover:text-green-600 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/blog' }">Blog</router-link>
                    <router-link to="/contact" class="text-gray-600 hover:text-green-600 font-medium" style="font-size: 17px;" :class="{ 'active': $route.path === '/contact' }">Contact</router-link>
                </div>
                
                <div class="flex items-center gap-4 mt-3 sm:mt-0 mr-5">
                    <span class="text-green-600 flex items-center text-sm font-medium">
                        <i class="pi pi-percentage mr-1 text-xs rounded-full border p-1" style="font-size: 8px;"></i> Weekly Discount!
                    </span>
                </div>
            </div>
            
            <!-- Hotline Number -->
            <span class="bg-red-600 text-white pl-8 pr-4 h-15 flex items-center relative rounded-r-lg -ml-6 z-10" style="clip-path: polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%);">
                <i class="pi pi-phone mr-2 text-sm"></i> 
                <span class="text-xs leading-tight" style="font-size: 16px;">
                    Hotline Number<br>
                    <span class="font-semibold">+9888-256-666</span>
                </span>
            </span>
        </div>
    </nav>
</template>

<script setup lang="ts">
</script>

<style scoped>
/* Add any component-specific styles here */
.active {
    color: #34C759;
    font-weight: bold;
}

</style>