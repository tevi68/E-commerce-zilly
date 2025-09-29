<template>
    <div class="min-h-screen flex flex-col">
        <nav class="text-sm text-gray-500 mb-6 px-6 mt-8">
            <router-link to="/" class="hover:underline text-gray-500 font-bold">Home</router-link> <span class="text-gray-400 text-2xl">›</span> Checkout
            <div class="bg-gray-200 w-full h-px mt-4"></div>
        </nav>
        <div class="p-6">
            <div class="grid grid-cols-12 gap-6">
                <!-- Left: Checkout form -->
                <div class="col-span-12 lg:col-span-8 order-last lg:order-first">
                    <CheckoutForm @placed="onPlaced" />
                </div>

                <!-- Right: Order summary + additional information -->
                <aside class="col-span-12 lg:col-span-4 order-first lg:order-last">
                    <!-- Additional information (notes) -->
                    <div class="mb-4">
                        <h3 class="text-2xl font-semibold mb-2">Additional information</h3>
                        <label class="text-sm text-gray-700 mb-1 block">Order notes (optional)</label><br></br>
                        <Textarea
                            v-model="notes"
                            class="w-full border rounded-md p-3 text-sm h-20 resize-none placeholder-gray-400"
                            :autoResize="false"
                            placeholder="Notes about your order, e.g. special notes for delivery."
                        />
                    </div>

                    <!-- Order card -->
                    <div class="overflow-hidden">
                        <div class="p-1 mt-3 font-semibold text-2xl text-gray-600">Your order</div>
                        <div class="p-0 mt-3">
                            <table class="w-full text-sm">
                                <thead class="bg-gray-100 text-left text-gray-600 text-xs">
                                    <tr>
                                        <th class="py-3 px-4">Product</th>
                                        <th class="py-3 px-4 text-right">Subtotal</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr v-for="(item, i) in store.items" :key="i" class="last:border-b-0">
                                        <td class="py-4 px-4 align-top">
                                            <div class="flex items-start">
                                                <img
                                                    v-if="item.image"
                                                    :src="item.image"
                                                    alt=""
                                                    class="w-16 h-16 object-cover rounded mr-4"
                                                />
                                                <div class="flex-1">
                                                    <div class="font-medium text-sm leading-tight">{{ item.title }}</div>
                                                    <div class="text-xs text-gray-500 mt-2">
                                                        <span class="mr-2">× {{ item.qty }}</span>
                                                        <div v-if="item.vendor?.toString() || 'Kevin'" class="mt-2 text-xs">
                                                            <span class="font-semibold">Vendor:</span>
                                                            <span class="font-normal ml-1">{{ item.vendor || 'Kevin' }}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td class="py-4 px-4 text-right font-semibold align-top">
                                            {{ formatCurrency(item.price * item.qty) }}
                                        </td>
                                    </tr>
                                </tbody>

                                <tfoot class="bg-gray-100 text-gray-600">
                                    <tr class="bg-gray-100">
                                        <td class="py-3 px-4 text-sm font-medium">Subtotal</td>
                                        <td class="py-3 px-4 text-right text-sm font-medium">{{ formatCurrency(store.subtotal.value) }}</td>
                                    </tr>
                                    <tr>
                                        <td class="py-4 px-4 text-lg font-semibold">Total</td>
                                        <td class="py-4 px-4 text-right text-lg font-semibold">{{ formatCurrency(store.subtotal.value) }}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>

                    <div class="mt-4 text-xs text-gray-500">
                        <p>Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.</p>
                    </div>
                </aside>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CheckoutForm from '../../components/CheckoutForm.vue'
import { useCartStore } from '../../store/cart'


const store = useCartStore()
const notes = ref('')

const onPlaced = (_payload: any) => {
  store.clearCart()
  notes.value = ''
}

const formatCurrency = (value: number) => {
  if (isNaN(value)) return '$0.00'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}
</script>