<template>
    <div class="flex flex-col h-full bg-white">
        <!-- Mobile Header (Similar to AppHeader's main section but simplified) -->
        <div class="p-4 flex items-center justify-between px-4">
            <div class="flex items-center">
                <img src="../../assets/images/zilly-logo.png" alt="Zilly Logo" class="h-10 mr-2" />
                <span class="text-2xl font-bold text-black">Zilly</span>
            </div>
            <div class="flex items-center space-x-4">
                <i class="pi pi-shopping-bag text-xl text-gray-700 relative">
                    <span class="absolute -top-3 -right-3 bg-yellow-400 text-gray-800 rounded-full text-xs w-5 h-5 flex items-center justify-center">0</span>
                </i>
                <i class="pi pi-times text-xl text-gray-700 cursor-pointer" @click="closeMenu"></i>
            </div>
        </div>

        <!-- Search and Categories -->
        <div class="p-4 flex items-stretch border-b border-gray-200">
            <button class="bg-white text-gray-700 p-3 px-4 border-r border-gray-300 flex items-center whitespace-nowrap">
                <i class="pi pi-bars mr-2"></i> All Categories <i class="pi pi-angle-down ml-2"></i>
            </button>
            <input type="text" placeholder="Type Your Products ..." class="p-3 flex-grow outline-none border-none bg-gray-100" />
            <button class="bg-white text-gray-700 p-3 px-4 flex items-center border-l border-gray-300">
                <i class="pi pi-search"></i>
            </button>
        </div>

        <!-- Navigation Links -->
        <div class="flex-grow overflow-y-auto">
        <ul class="divide-y divide-gray-200">
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/" class="text-green-600 font-medium" @click="handleNavigate">Home</router-link>
                <i :class="[expandedMenus['home'] ? 'pi-minus' : 'pi-plus']" class="pi text-gray-600 cursor-pointer" @click="toggleSubMenu('home')"></i>
            </div>
            <ul v-if="expandedMenus['home']" class="bg-gray-100 divide-y divide-gray-200 pl-8">
                <li><router-link to="/home-sub1" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Home Sub-item 1</router-link></li>
                <li><router-link to="/home-sub2" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Home Sub-item 2</router-link></li>
            </ul>
            </li>
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/pages" class="text-gray-600" @click="handleNavigate">Pages</router-link>
                <i :class="[expandedMenus['pages'] ? 'pi-minus' : 'pi-plus']" class="pi text-gray-600 cursor-pointer" @click="toggleSubMenu('pages')"></i>
            </div>
            <ul v-if="expandedMenus['pages']" class="bg-gray-100 divide-y divide-gray-200 pl-8">
                <li><router-link to="/pages-sub1" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Pages Sub-item 1</router-link></li>
                <li><router-link to="/pages-sub2" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Pages Sub-item 2</router-link></li>
            </ul>
            </li>
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/shop" class="text-gray-600" @click="handleNavigate">Shop</router-link>
                <i :class="[expandedMenus['shop'] ? 'pi-minus' : 'pi-plus']" class="pi text-gray-600 cursor-pointer" @click="toggleSubMenu('shop')"></i>
            </div>
            <ul v-if="expandedMenus['shop']" class="bg-gray-100 divide-y divide-gray-200 pl-8">
                <li><router-link to="/shop-sub1" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Shop Sub-item 1</router-link></li>
                <li><router-link to="/shop-sub2" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Shop Sub-item 2</router-link></li>
            </ul>
            </li>
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/vendor" class="text-gray-600" @click="handleNavigate">Vendor</router-link>
                <i :class="[expandedMenus['vendor'] ? 'pi-minus' : 'pi-plus']" class="pi text-gray-600 cursor-pointer" @click="toggleSubMenu('vendor')"></i>
            </div>
            <ul v-if="expandedMenus['vendor']" class="bg-gray-100 divide-y divide-gray-200 pl-8">
                <li><router-link to="/vendor-sub1" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Vendor Sub-item 1</router-link></li>
                <li><router-link to="/vendor-sub2" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Vendor Sub-item 2</router-link></li>
            </ul>
            </li>
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/elements" class="text-gray-600" @click="handleNavigate">Elements</router-link>
                <i :class="[expandedMenus['elements'] ? 'pi-minus' : 'pi-plus']" class="pi text-gray-600 cursor-pointer" @click="toggleSubMenu('elements')"></i>
            </div>
            <ul v-if="expandedMenus['elements']" class="bg-gray-100 divide-y divide-gray-200 pl-8">
                <li><router-link to="/elements-sub1" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Elements Sub-item 1</router-link></li>
                <li><router-link to="/elements-sub2" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Elements Sub-item 2</router-link></li>
            </ul>
            </li>
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/blog" class="text-gray-600" @click="handleNavigate">Blog</router-link>
                <i :class="[expandedMenus['blog'] ? 'pi-minus' : 'pi-plus']" class="pi text-gray-600 cursor-pointer" @click="toggleSubMenu('blog')"></i>
            </div>
            <ul v-if="expandedMenus['blog']" class="bg-gray-100 divide-y divide-gray-200 pl-8">
                <li><router-link to="/blog-sub1" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Blog Sub-item 1</router-link></li>
                <li><router-link to="/blog-sub2" class="block p-3 text-gray-700 hover:bg-gray-200" @click="handleNavigate">Blog Sub-item 2</router-link></li>
            </ul>
            </li>
            <li>
            <div class="flex justify-between items-center p-4">
                <router-link to="/contact" class="text-gray-600" @click="handleNavigate">Contact</router-link>
            </div>
            </li>
        </ul>
        </div>
        <!-- Contact Info and Social Media -->
        <div class="p-4 border-t border-gray-200 mt-auto">
        <p class="text-gray-700 text-sm mb-2">25.08.2025</p>
        <p class="text-gray-700 text-sm mb-2">23/A Mark Street Road, Newyork City</p>
        <p class="text-gray-700 text-sm mb-2">+9888-256-666</p>
        <p class="text-gray-700 text-sm mb-4">info@zillystore.com</p>
        <div class="flex space-x-4">
            <i class="pi pi-facebook text-gray-600 hover:text-green-600 cursor-pointer"></i>
            <i class="pi pi-twitter text-gray-600 hover:text-green-600 cursor-pointer"></i>
            <i class="pi pi-pinterest text-gray-600 hover:text-green-600 cursor-pointer"></i>
            <i class="pi pi-instagram text-gray-600 hover:text-green-600 cursor-pointer"></i>
            <i class="pi pi-tiktok text-gray-600 hover:text-green-600 cursor-pointer"></i>
        </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { defineEmits, ref } from 'vue';

const emit = defineEmits(['close']);

const closeMenu = () => {
  emit('close');
};

const expandedMenus = ref<Record<string, boolean>>({
  home: false,
  pages: false,
  shop: false,
  vendor: false,
  elements: false,
  blog: false,
});

const toggleSubMenu = (menuId: string) => {
  expandedMenus.value[menuId] = !expandedMenus.value[menuId];
};

const handleNavigate = () => {
  emit('close');
};
</script>

<style scoped>
/* Add any component-specific styles here */
</style>
