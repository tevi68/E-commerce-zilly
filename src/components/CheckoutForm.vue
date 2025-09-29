<template>
    <div class="min-h-screen flex flex-col">
        <!-- Coupon Banner -->
        <div class="mb-4 p-4 rounded border-gray-300 border flex">
            <div class="mt-1 text-gray-600 font-bold">Have a coupon?</div> <Button label="Click here to enter your code" link size="small" class="!text-green-600 hover:underline" />
        </div>

        <form @submit.prevent="onSubmit" class="space-y-6" novalidate>
            <h3 class="text-lg font-semibold">Billing details</h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- First Name -->
                <div>
                    <label class="block text-sm text-gray-700">First Name *</label>
                    <InputText v-model="form.firstName" @blur="v$.firstName.$touch()" class="w-full mt-1" />
                    <small v-if="v$.firstName.$error" class="text-red-600">{{ fieldError('firstName') }}</small>
                </div>

                <!-- Last Name -->
                <div>
                    <label class="block text-sm text-gray-700">Last Name *</label>
                    <InputText v-model="form.lastName" @blur="v$.lastName.$touch()" class="w-full mt-1" />
                    <small v-if="v$.lastName.$error" class="text-red-600">{{ fieldError('lastName') }}</small>
                </div>

                <!-- Company -->
                <div class="md:col-span-2">
                    <label class="block text-sm text-gray-700">Company Name</label>
                    <InputText v-model="form.company" class="w-full mt-1" />
                </div>

                <!-- Country -->
                <div class="md:col-span-2">
                    <label class="block text-sm text-gray-700">Select Your Country *</label>
                    <Dropdown v-model="form.country" :options="countries" optionLabel="name" optionValue="name"
                        placeholder="-- Select country --" @blur="v$.country.$touch()" class="w-full mt-1" />
                    <small v-if="v$.country.$error" class="text-red-600">{{ fieldError('country') }}</small>
                </div>

                <!-- Address -->
                <div class="md:col-span-2">
                    <label class="block text-sm text-gray-700">House number and street name *</label>
                    <InputText v-model="form.address1" @blur="v$.address1.$touch()" class="w-full mt-1" />
                    <small v-if="v$.address1.$error" class="text-red-600">{{ fieldError('address1') }}</small>
                </div>

                <div class="md:col-span-2">
                    <label class="block text-sm text-gray-700">Apartment, suite, unit, etc. (optional)</label>
                    <InputText v-model="form.address2" class="w-full mt-1" />
                </div>

                <!-- City -->
                <div>
                    <label class="block text-sm text-gray-700">Town / City *</label>
                    <InputText v-model="form.city" @blur="v$.city.$touch()" class="w-full mt-1" />
                    <small v-if="v$.city.$error" class="text-red-600">{{ fieldError('city') }}</small>
                </div>

                <!-- State -->
                <div>
                    <label class="block text-sm text-gray-700">State / County</label>
                    <Dropdown v-model="form.state" :options="states" placeholder="Select State" class="w-full mt-1" />
                </div>

                <!-- ZIP -->
                <div>
                    <label class="block text-sm text-gray-700">ZIP Code *</label>
                    <InputText v-model="form.postcode" @blur="v$.postcode.$touch()" class="w-full mt-1" />
                    <small v-if="v$.postcode.$error" class="text-red-600">{{ fieldError('postcode') }}</small>
                </div>

                <!-- Phone -->
                <div>
                    <label class="block text-sm text-gray-700">Phone *</label>
                    <InputText v-model="form.phone" @blur="v$.phone.$touch()" class="w-full mt-1" />
                    <small v-if="v$.phone.$error" class="text-red-600">{{ fieldError('phone') }}</small>
                </div>

                <!-- Email -->
                <div class="md:col-span-2">
                    <label class="block text-sm text-gray-700">Email address *</label>
                    <InputText type="email" v-model="form.email" @blur="v$.email.$touch()" class="w-full mt-1" />
                    <small v-if="v$.email.$error" class="text-red-600">{{ fieldError('email') }}</small>
                </div>
            </div>

            <!-- Payment -->
            <div class="pt-4 bg-gray-100 text-gray-600">
                <!-- Payment Method -->
                <div class="p-4">
                    <div class="flex items-center gap-2 mb-2">
                        <RadioButton v-model="form.payment" inputId="cod" value="cod" />
                        <label for="cod" class="font-medium">Cash on delivery</label>
                    </div>

                    <!-- Description Box with arrow -->
                    <div class="relative bg-gray-200 text-gray-700 text-sm p-3 rounded">
                        <div class="absolute -top-2 left-4 w-3 h-3 bg-gray-200 rotate-45"></div>
                        Pay with cash upon delivery.
                    </div>
                </div>

                <!-- Divider -->
                <div class="bg-gray-300 w-full h-px"></div>

                <!-- Privacy Text & Submit -->
                <div class="flex items-center justify-between p-4">
                    <p class="text-sm text-gray-600">
                        Your personal data will be used to process your order, support your experience
                        throughout this website, and for other purposes described in our
                        <a href="#" class="text-green-600 underline">privacy policy</a>.
                    </p>
                </div>
                <div class="flex justify-end p-4 pt-0">
                    <Button type="submit" label="Place order" class="!bg-green-600 hover:!bg-green-700 text-white px-6 py-2 rounded font-semibold" />
                </div>
            </div>

        </form>
    </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../store/cart'
import useVuelidate from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'


const router = useRouter()
const store = useCartStore()

const form = reactive({
    firstName: '',
    lastName: '',
    company: '',
    country: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    postcode: '',
    phone: '',
    email: '',
    payment: 'cod'
})

const rules = computed(() => ({
    firstName: { required },
    lastName: { required },
    country: { required },
    address1: { required },
    city: { required },
    postcode: { required },
    phone: { required },
    email: { required, email }
}))

const v$ = useVuelidate(rules, form)

const countries = [
    { name: 'United States (US)' },
    { name: 'Canada' },
    { name: 'United Kingdom' }
]

const states = ['California', 'New York', 'Texas']

const fieldMessages: Record<string, string> = {
    firstName: 'Billing First Name is a required field.',
    lastName: 'Billing Last Name is a required field.',
    country: 'Billing Country is a required field.',
    address1: 'Billing Street Address is a required field.',
    city: 'Billing Town / City is a required field.',
    postcode: 'Billing Post Code / Zip is a required field.',
    phone: 'Billing Phone is a required field.',
    email: 'Billing Email Address is a required field.'
}

const fieldError = (name: string) => {
    const f: any = (v$ as any).value[name]
    if (!f || !f.$error) return ''
    const emailErr = f.$errors.find((e: any) => e.$validator === 'email')
    if (emailErr) return 'Please enter a valid email address.'
    const requiredErr = f.$errors.find((e: any) => e.$validator === 'required')
    if (requiredErr) return fieldMessages[name] || 'This field is required.'
    return 'Invalid value.'
}

const emit = defineEmits<{ (e: 'placed', payload: any): void }>()

const onSubmit = async () => {
    const valid = await (v$ as any).value.$validate()
    if (!valid) {
        ;(v$ as any).value.$touch()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
    }
    const order = {
        billing: { ...form },
        items: store.items,
        total: store.subtotal.value
    }
    emit('placed', order)
    router.push({ name: 'ThankYou' }).catch(() => {})
}
</script>
