<template>
    <div class="container mx-auto py-8">
        <!-- Breadcrumbs -->
        <nav class=" text-gray-500 text-md font-semibold">
            <router-link to="/" class="hover:underline">Home</router-link> >
            <span class="text-gray-700">Blog</span>
        </nav>
        <div class="border-b border-gray-300 pb-6 mb-6"></div>

        <div class="flex flex-col lg:flex-row gap-8">
            <!-- Main content -->
            <div class="w-full lg:w-8/12 space-y-8">
                <div v-for="post in posts" :key="post.id" class="p-4 shadow rounded-lg border-gray-300 border">
                    <img
                        :alt="post.title"
                        :src="post.image"
                        class="w-full h-80 object-cover rounded-lg mb-4"
                    />
                    <div class="text-xl font-semibold text-gray-800 mb-2">{{ post.title }}</div>
                    <div class="flex items-center text-sm text-gray-500 mb-4">
                        <span>{{ post.date }}</span>
                        <span class="mx-2 text-gray-400">•</span>
                        <span>{{ post.comments }} Comments</span>
                    </div>
                    <p class="text-gray-600 mb-4">{{ post.content }}</p>
                    <div class="flex gap-2 flex-wrap">
                        <Tag
                            v-for="tag in post.tags"
                            :key="tag"
                            :value="tag"
                            class="text-xs"
                        />
                    </div>
                </div>
            </div>

            <!-- Sidebar -->
            <div class="w-full lg:w-4/12 space-y-8">
                <div class="lg:sticky lg:top-15">
                    <!-- Search -->
                    <div class="border border-gray-300 rounded-lg px-8 p-4">
                        <div class="text-lg font-semibold text-gray-700 mb-2">Search Here ...</div>
                        <div class="border-b border-gray-300 pb-1 mb-6"></div>
                        <div class="p-inputgroup">
                            <InputText placeholder="Search" />
                            <Button icon="pi pi-search" class="p-button-primary" />
                        </div>
                    </div>
    
                    <!-- Categories -->
                    <div class="border border-gray-300 rounded-lg px-8 p-4 mt-8">
                        <div class="text-lg font-semibold text-gray-700 mb-2">Categories</div>
                        <div class="border-b border-gray-300 pb-1 mb-6"></div>
                        <ul class="list-none p-0 m-0 space-y-2">
                            <li
                                v-for="category in categories"
                                :key="category.name"
                                class="flex justify-between items-center text-gray-600"
                            >
                                <span>{{ category.name }} ({{ category.count }})</span>
                            </li>
                        </ul>
                    </div>
    
                    <!-- Latest Post -->
                    <div class="border border-gray-300 rounded-lg px-8 p-4 mt-8">
                        <div class="text-lg font-semibold text-gray-700 mb-2">Latest Post</div>
                        <div class="border-b border-gray-300 pb-1 mb-6"></div>
                        <div class="space-y-4">
                            <div
                                v-for="latest in latestPosts"
                                :key="latest.id"
                                class="flex items-start"
                            >
                                <img
                                    :src="latest.image"
                                    :alt="latest.title"
                                    class="w-16 h-16 object-cover mr-3 rounded"
                                />
                                <div>
                                    <div class="text-sm font-medium text-gray-800">{{ latest.title }}</div>
                                    <div class="text-xs text-gray-500 mt-1">{{ latest.date }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
    
                    <!-- Tags -->
                    <div class="border border-gray-300 rounded-lg px-8 p-4 mt-8">
                        <div class="text-lg font-semibold text-gray-700 mb-2">Tags</div>
                        <div class="border-b border-gray-300 pb-1 mb-6"></div>
                        <div class="flex flex-wrap gap-2">
                            <Tag
                                v-for="tag in allTags"
                                :key="tag"
                                :value="tag"
                                class="text-xs mb-2"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'



const posts = [
    {
        id: 1,
        title: 'Experience The Essence Of Traditional Cuisine',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/blog_02-960x520.jpg',
        date: '17.11.2023',
        comments: 2,
        content: 'When an unknown printer took a galley of type and scrambled lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac consequat diam diam vel iaculis pellentesque egestas feugiat. Nunc fermentum vitae rutrum pellentesque egestas elementum. Mauris ipsum semper facilisis pharetra dolor. Diam vitae facilisis quis rhoncus ultrices vitae, viverra habitasse varius. Aliquam sapien, ipsum cursus […]',
        tags: ['Fresan Food']
    },
    {
        id: 2,
        title: 'Discover The Secrets Of Our House-made Pasta',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/blog_07-960x520.jpg',
        date: '17.11.2023',
        comments: 2,
        content: 'When an unknown printer took a galley of type and scrambled lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac consequat diam diam vel iaculis pellentesque egestas feugiat. Nunc fermentum vitae rutrum pellentesque egestas elementum. Mauris ipsum semper facilisis pharetra dolor. Diam vitae facilisis quis rhoncus ultrices vitae, viverra habitasse varius. Aliquam sapien, ipsum cursus […]',
        tags: ['Nutrition']
    },
    {
        id: 3,
        title: 'Dive Into The Bold Flavors Of Our Grilled Meats',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/blog_05-960x520.jpg',
        date: '17.11.2023',
        comments: 2,
        content: 'When an unknown printer took a galley of type and scrambled lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac consequat diam diam vel iaculis pellentesque egestas feugiat. Nunc fermentum vitae rutrum pellentesque egestas elementum. Mauris ipsum semper facilisis pharetra dolor. Diam vitae facilisis quis rhoncus ultrices vitae, viverra habitasse varius. Aliquam sapien, ipsum cursus […]',
        tags: ['Fresan Food', 'Vegetables']
    },
    {
        id: 4,
        title: 'Discover The Allure Of Our Vegetarian Menu Options',
        image: 'https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/blog_09-960x520.jpg',
        date: '17.11.2023',
        comments: 2,
        content: 'When an unknown printer took a galley of type and scrambled lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac consequat diam diam vel iaculis pellentesque egestas feugiat. Nunc fermentum vitae rutrum pellentesque egestas elementum. Mauris ipsum semper facilisis pharetra dolor. Diam vitae facilisis quis rhoncus ultrices vitae, viverra habitasse varius. Aliquam sapien, ipsum cursus […]',
        tags: ['Fresan Food', 'Vegetables']
    }
]

const categories = [
    { name: 'Committez', count: 1 },
    { name: 'Fresh Pixels', count: 1 },
    { name: 'Fresan Food', count: 5 },
    { name: 'Nutrition', count: 4 },
    { name: 'Vegetables', count: 4 }
]

const latestPosts = posts.slice(0, 4)
const allTags = computed(() => {
    return [...new Set(posts.flatMap(post => post.tags))]
})

</script>

<style scoped>
:deep(.p-tag) {
    background-color: #f3f4f6;
    color: #4b5563;
    border-radius: 0.375rem;
    padding: 0.125rem 0.5rem;
}
</style>
