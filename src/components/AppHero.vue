<template>
  <div class="container mx-auto mt-6">
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <!-- Big hero left -->
      <div class="md:col-span-1 lg:col-span-2">
        <div class="relative rounded-2xl overflow-hidden shadow-sm h-full">
          <img
            src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/home_01_sl_1.jpg"
            alt="Fresh Organic Food"
            class="w-full h-full object-cover aspect-video"
          />
          <!-- overlay text -->
          <div class="absolute inset-0 flex items-center">
            <div class="pl-8 md:pl-14 lg:pl-16">
              <span class="inline-block bg-red-600 text-white text-xs font-semibold rounded-md px-2 py-1 shadow">
                100% Farm Fresh Food
              </span>
              <h2 class="mt-2 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#101828] font-script">
                Fresh Organic
              </h2>
              <p class="mt-1 text-base md:text-lg font-semibold text-green-700">Food For All</p>
              <p class="mt-3 text-2xl md:text-3xl font-extrabold text-[#101828]">$59.00</p>
              <button class="mt-4 cursor-pointer text-xs bg-green-700 hover:bg-green-800 text-white font-semibold rounded-full px-6 py-2">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Right banners: 1 top wide, 2 bottom half -->
      <div class="md:col-span-1 flex flex-col gap-4 h-full">
        <!-- Top banner with price -->
        <div class="relative rounded-2xl overflow-hidden shadow-sm flex-grow">
          <img
            src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/home_01_sl_2.jpg"
            alt="Premium Honeynuts"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 p-6 flex flex-col justify-between items-start">
            <div>
              <h3 class="text-sm md:text-2xl font-extrabold text-gray-900">Premium Honeynuts</h3>
              <p class="mt-1 text-gray-600 text-xs">100% Salted Organic Nuts</p>
              <p class="mt-3 text-2xl font-extrabold text-red-600">$15.00</p>
            </div>
            <button class="mt-2 bg-white :bg-green-500 hover:bg-green-600 cursor-pointer text-gray-900 font-semibold rounded-full px-3 py-1 shadow text-xs">Shop Now</button>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4 flex-grow">
          <!-- Bottom right -->
          <div class="relative rounded-2xl overflow-hidden shadow-sm h-full">
            <img
              src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/home_01_sl_3.jpg"
              alt="Dark wash FaceWash"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 p-6 flex flex-col justify-between items-start">
              <div>
                <h3 class="text-sm font-semibold text-white">Dark wash FaceWash</h3>
                <p class="text-xs text-white text-center">All Fixed Size</p>
              </div>
              <button class="mt-2 :bg-green-500 hover:bg-green-600 cursor-pointer text-xs bg-white text-gray-900 font-semibold rounded-full px-3 py-1 shadow">Shop Now</button>
            </div>
          </div>
          <!-- Bottom left -->
          <div class="relative rounded-2xl overflow-hidden shadow-sm h-full">
            <img
              src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/slider_home_1_4.jpg"
              alt="New Baby Diaper"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 p-6 flex flex-col justify-between items-start">
              <div>
                <h3 class="text-sm font-semibold text-gray-900">New Baby Diaper</h3>
                <p class="text-xs text-gray-800">Top Quality Product</p>
              </div>
              <button class="mt-2 bg-white text-gray-900 :bg-green-500 hover:bg-green-600 cursor-pointer text-xs font-semibold rounded-full px-3 py-1 shadow">Shop Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
