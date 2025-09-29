<template>
    <!-- Top Bar -->
    <div class="bg-[#1b8057] text-white text-sm p-2 hidden md:flex justify-between items-center px-4">
        <div class="flex items-center space-x-4">
            <span class="flex items-center"><i class="pi pi-map-marker text-xs mr-1"></i> 23/A Mark Street Road, Newyork City</span>
            <span class="flex items-center"><i class="pi pi-envelope text-xs mr-1"></i> info@zillystore.com</span>
        </div>
        <div class="flex items-center space-x-4">
            <i class="pi pi-angle-left text-xs"></i>
                <span>Try zilly for free <a href="#" class="text-yellow-300">Open store right now</a></span>
            <i class="pi pi-angle-right text-xs"></i>
        </div>
    </div>

    <!-- Main Header -->
    <div class="bg-white top-0 z-40 sticky md:static mt-3">
        <div class="container mx-auto px-4 py-3 md:px-6 md:p-5 flex items-center">
            <!-- Logo + Title -->
            <div class="flex items-center shrink-0">
                <img src="../assets/images/zilly-logo.png"
                    alt="Zilly Logo"
                    class="h-10 mr-2 md:h-16" />
                <div>
                    <span class="font-bold text-black text-2xl md:text-4xl">Zilly</span>
                </div>
            </div>

            <!-- Search (Hidden on mobile) -->
            <div
                class="hidden md:flex items-stretch border border-gray-300 rounded-full overflow-hidden flex-1 mx-6 h-12 md:h-14">
                <button
                    class="bg-white text-gray-700 px-3 md:px-4 border-r border-gray-300 flex items-center whitespace-nowrap text-sm md:text-base">
                    <i class="pi pi-bars mr-2"></i>
                    All Categories
                    <i class="pi pi-angle-down ml-2"></i>
                </button>
                <input type="text"
                    placeholder="Type Your Products ..."
                    class="p-2 md:p-3 flex-grow outline-none border-none bg-gray-100 text-sm md:text-base" />
                <Button label="Search" icon="pi pi-search"
                        class="bg-yellow-400 hover:bg-yellow-500 text-black px-4 md:px-6 rounded-r-full text-sm md:text-base" />
            </div>

            <!-- Right icons -->
            <div class="flex items-center space-x-2 md:space-x-5 ml-auto shrink-0">
                <!-- Import SignInModal -->
                <SignInModal ref="signInModal" />
                <!-- User Icon -->
                <i @click="openSignIn"
                    class="pi pi-user cursor-pointer icon-size text-gray-700 
                        md:rounded-full md:bg-gray-200 md:p-2">
                </i>

                <span class="hidden md:inline text-gray-500">|</span>

                <!-- Refresh -->
                <div class="relative cursor-pointer">
                    <i class="pi pi-refresh text-gray-500 icon-size"></i>
                    <span
                        class="absolute -top-4 -right-2 bg-yellow-400 text-gray-800 rounded-full 
                            text-[10px] md:text-sm w-4 h-4 md:w-6 md:h-6 flex items-center justify-center">0</span>
                </div>

                <!-- Cart -->
                <div class="relative cursor-pointer" @click="store.isCartOpen.value = true">
                    <i class="pi pi-shopping-bag text-gray-500 icon-size"></i>

                    <span
                        class="absolute -top-4 -right-2 bg-yellow-400 text-gray-800 rounded-full 
                            text-[10px] md:text-sm w-4 h-4 md:w-6 md:h-6 flex items-center justify-center">
                        {{ store.cartCount.value }}
                    </span>
                </div>

                <!-- Wishlist -->
                <div class="relative cursor-pointer" @click="router.push('/wishlist')">
                    <i class="pi pi-heart text-gray-500 icon-size"></i>
                    <span
                        class="absolute -top-4 -right-2 bg-yellow-400 text-gray-800 rounded-full 
                            text-[10px] md:text-sm w-4 h-4 md:w-6 md:h-6 flex items-center justify-center">
                        {{ store.wishlistCount.value }}
                    </span>
                </div>

                <!-- Mobile menu toggle -->
                <i class="pi pi-times icon-size text-gray-700 cursor-pointer"
                @click="toggleMobileMenu" v-if="isMobileMenuVisible"></i>
                <i class="pi pi-bars icon-size text-gray-700 cursor-pointer"
                @click="toggleMobileMenu" v-else></i>
            </div>

        </div>
    </div>


    <Drawer v-model:visible="isMobileMenuVisible" position="left" :modal="true" :dismissible="true" :showCloseIcon="false" header="" :pt="{ header: { class: 'hidden' }, closeButton: { class: 'hidden' }, content: { class: 'p-0 h-full overflow-y-auto' } }" class="!w-80 sm:!w-[420px]">
        <MobileMenu @close="toggleMobileMenu" />
    </Drawer>

    <SignInModal ref="signInModal" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from 'primevue/button';
import MobileMenu from './App/MobileMenu.vue';
import Drawer from 'primevue/drawer';
import { useCartStore } from '../store/cart'
import { useRouter } from 'vue-router';
import SignInModal from "../auth/SignInModal.vue";

const isMobileMenuVisible = ref(false);
const store = useCartStore()
const router = useRouter();

const toggleMobileMenu = () => {
  isMobileMenuVisible.value = !isMobileMenuVisible.value;
};

//========= Sign In Modal =========
const signInModal = ref<InstanceType<typeof SignInModal> | null>(null);

function openSignIn() {
  signInModal.value?.open();
}
//=========== End Sign In Modal =========
</script>

<style scoped>
/* Add any component-specific styles here */
.icon-size {
    font-size: 20px; /* default mobile */
  }
  @media (min-width: 768px) {
    .icon-size {
      font-size: 22px; /* desktop */
    }
  }
</style>
