<template>
    <div class="min-h-screen flex flex-col">
        <!-- Header -->
        <AppHeader />

        <!-- Navbar: sticky -->
        <AppNavbar />

        <!-- Main Content -->
        <main class="flex-1 container mx-auto px-4 sm:px-8 mt-4">
            <router-view />
            <ConfirmDialog />
            <Toast />
            <MiniCartDrawer />
        </main>

        <!-- Footer -->
        <AppFooter />
    </div>
</template>


<script setup lang="ts">
import AppHeader from "./components/AppHeader.vue";
import AppNavbar from "./components/AppNavbar.vue";
import AppFooter from "./components/AppFooter.vue";
import MiniCartDrawer from "./components/MiniCartDrawer.vue";
</script>

<style scoped>
html, body {
  height: 100%;
}
</style>
