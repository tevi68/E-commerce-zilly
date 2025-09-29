<template>
    <div v-if="store.isCartOpen.value" class="fixed inset-0 z-40">
        <div class="absolute inset-0 bg-black/30" @click="closeDrawer"></div>
        <aside class="absolute right-0 top-0 h-full w-80 bg-white shadow-sm border border-gray-200 z-10 flex flex-col">
            <div class="p-4 flex items-center justify-between">
                    <div class="relative flex items-center gap-3 cursor-pointer group">
                    <!-- Shopping bag icon -->
                    <i class="pi pi-shopping-bag text-xl text-gray-700" :class="{'md:text-2xl': true}" style="font-size: 1.3rem;"></i>

                    <!-- Badge -->
                    <span class="absolute -top-3 -left bg-yellow-400 text-gray-800 rounded-full text-xs w-5 h-5 flex items-center justify-center font-semibold shadow-md" style="margin-left: 8px;">
                        {{ store.cartCount.value }}
                    </span>

                    <!-- Label -->
                    <span class="font-semibold text-lg md:text-xl text-gray-700">Cart Item</span>
                </div>
                <div class="flex items-center gap-2">
                    <button v-if="store.items.length > 0" class="text-gray-400 hover:text-gray-600 text-sm mr-2" @click="store.clearCart">Clear All</button>
                    <button class="text-gray-400 hover:text-gray-600 cursor-pointer w-8 h-8 rounded-full flex items-center justify-center" @click="closeDrawer"><i class="pi pi-times"></i></button>
                </div>
            </div>
            <div class="bg-gray-200 w-full h-px shadow-sm"></div>
            <div class="p-4 flex-1 overflow-y-auto" v-if="store.items.length">
                <div v-for="(item, idx) in store.items" :key="idx" class="flex items-start gap-3 border-b pb-4 mb-4">
                    <Image :src="item.image" alt="thumb" class="w-12 h-12 object-contain bg-gray-200 rounded" preview/>
                    <div class="flex-1">
                        <div class="font-medium text-sm line-clamp-2">{{ item.title }}</div>
                        <div class="text-xs text-gray-500" v-if="item.tag">Weight: {{ item.tag }}</div>
                        <div class="mt-2 flex items-center gap-2">
                            <div class="border border-gray-300 rounded flex items-center">
                                <button class="px-2 py-1 cursor-pointer" @click="store.updateQty(idx, item.qty - 1)">-</button>
                                <span class="w-6 text-center text-sm">{{ item.qty }}</span>
                                <button class="px-2 py-1 cursor-pointer" @click="store.updateQty(idx, item.qty + 1)">+</button>
                            </div>
                            <button class="ml-auto text-xs text-red-500 flex items-center gap-1 cursor-pointer bg-red-100 h-8 w-8 rounded-full justify-center" @click="confirmRemoveItem(idx)"><i class="pi pi-trash"></i></button>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class="p-4 flex-1 flex flex-col items-center justify-center text-center">
                <div class="p-1">
                <img src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/plugins/shopbuilder-pro/assets/images/empty-cart.jpg" alt="Empty Cart" class="w-50 h-auto mb-4 bg-gray-100 p-1">
                </div>
                <p class="text-gray-600 mb-4 font-semibold mt-2">No products in the cart.</p>
                <router-link to="/" class="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700" @click="closeDrawer">Go Shopping</router-link>
            </div>
            <div class="bg-gray-200 w-full h-px shadow-sm"></div>
            <div class="p-4">
                <p class="font-semibold text-gray-400 text-sm"><i class="pi pi-ticket text-green-600 mr-1"></i><router-link to="/" class="hover:underline text-green-600"> Click Here</router-link> Apply Coupon</p>
                <div class="border border-gray-300 rounded-lg p-3 mt-4">
                    <div class="flex items-center justify-between text-sm mb-1"><span class="text-gray-600">Subtotal</span><span>${{ store.subtotal.value.toFixed(2) }}</span></div>
                    <div class="flex items-center justify-between font-semibold"><span>Total</span><span>${{ store.subtotal.value.toFixed(2) }}</span></div>
                </div>
                <div class="mt-4 flex gap-3">
                    <router-link to="/cart" class="flex-1 bg-[#efeff4] text-black px-4 py-2 rounded font-semibold cursor-pointer hover:bg-green-600 hover:text-white border border-[#efeff4]"
                        @click="closeDrawer">View cart</router-link>
                    <router-link to="/checkout" class="flex-1 bg-green-600 text-white px-4 py-2 rounded font-semibold cursor-pointer hover:bg-green-700 flex items-center justify-center"
                        @click="closeDrawer">Checkout</router-link>
                </div>
            </div>
        </aside>
    </div>
</template>

<script setup lang="ts">
import { useCartStore } from '../store/cart'
import { RouterLink } from 'vue-router'
import { useConfirm } from "primevue/useconfirm";
import { useToast } from 'primevue/usetoast';


const store = useCartStore()
const confirm = useConfirm()
const toast = useToast()

const closeDrawer = () => {
  store.isCartOpen.value = false
}

const confirmRemoveItem = (index: number) => {
  confirm.require({
    message: 'Are you sure you want to remove this item?',
    header: 'Confirmation',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      store.removeItem(index)
      toast.add({ severity: 'success', summary: 'Success', detail: 'Delete Success', life: 3000 });
    },
    reject: () => {
        toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted', life: 3000 });
    }
  })
}
</script>
