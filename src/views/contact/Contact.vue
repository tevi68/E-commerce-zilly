<template>
    <div class="container mx-auto py-12">
        <!-- Breadcrumbs -->
        <nav class=" text-gray-500 text-md font-semibold">
            <router-link to="/" class="hover:underline">Home</router-link> >
            <span class="text-gray-700">Contact Us</span>
        </nav>
        <div class="border-b border-gray-300 pb-6 mb-6">

        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-20">
            <!-- Left Side: Info + Form -->
            <div class="space-y-8">
                <!-- How Can We Help You -->
                <div class="">
                    <h4 class="text-4xl font-semibold mb-4 text-gray-800">
                        How Can We Help You?
                    </h4>
                    <p class="text-gray-600 mb-4">
                        When an unknown printer took a galley of type and scrambled it to make type pecimen book. It has survived not only five areafact types remaining essentially unchang edIt.
                    </p>
                    <ul class="space-y-6 text-gray-700 mt-10">
                        <li class="flex items-start space-x-4">
                            <!-- Icon -->
                            <div>
                                <i class="pi pi-envelope text-gray-500 bg-gray-100 rounded-full p-3" style="font-size: 1.4rem;"></i>
                            </div>
                            <!-- Text -->
                            <div>
                                <h4 class="font-semibold text-xl">Email</h4>
                                <h5 class="text-xl">contact@example.com</h5>
                            </div>
                        </li>

                        <li class="flex items-start space-x-4">
                            <div>
                                <i class="pi pi-phone text-gray-500 bg-gray-100 rounded-full p-3" style="font-size: 1.4rem;"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold text-xl">Phone</h4>
                                <h5 class="text-xl">+855 12 345 678</h5>
                            </div>
                        </li>

                        <li class="flex items-start space-x-4">
                            <div>
                                <i class="pi pi-map-marker text-gray-500 bg-gray-100 rounded-full p-3" style="font-size: 1.4rem;"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold text-xl">Location</h4>
                                <h5 class="text-xl">Phnom Penh, Cambodia</h5>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Right Side: Map -->
            <div class="overflow-hidden">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15644.713114354775!2d104.8921676!3d11.5563738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513c0b3d1e15%3A0x9cf4e63a64a6b5e!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1678345948543!5m2!1sen!2skh"
                    width="100%"
                    height="500"
                    style="border:0;"
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
        <div class="bg-gray-100 p-6 mt-10">
            <h4 class="text-2xl font-semibold mb-4 text-gray-800">
                Fill Up The Form If You Have Any Question
            </h4>
            <form class="space-y-4">
                <!-- Grid 2x2 -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <!-- Name -->
                    <input
                        type="text"
                        placeholder="Your Name"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white"
                    />

                    <!-- Email -->
                    <input
                        type="email"
                        placeholder="Your Email"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white"
                    />

                    <!-- Phone -->
                    <input
                        type="tel"
                        placeholder="Your Phone"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white"
                    />

                    <!-- Subject -->
                    <select class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white">
                        <option>-select-</option>
                        <option>Option 1</option>
                        <option>Option 2</option>
                    </select>
                </div>

                <!-- Message -->
                <textarea
                    rows="4"
                    placeholder="Your Message"
                    class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white"
                ></textarea>
                <div>
                    <!-- Submit -->
                    <button type="submit" class="bg-gray-800 text-white font-bold py-4 px-4 rounded-full hover:bg-gray-700 transition cursor-pointer">
                        Send Your Message
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>
