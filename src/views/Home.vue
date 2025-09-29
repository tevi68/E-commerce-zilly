<template>
	<main class="flex-grow">
		<CategoriesRow />
		<AppHero />
		<FeaturedProducts />
		<Top />
		<TrendingProducts />
	</main>
</template>

<script setup lang="ts">
import CategoriesRow from "../components/CategoriesRow.vue";
import AppHero from "../components/AppHero.vue";
import FeaturedProducts from "../components/FeaturedProducts.vue";
import TrendingProducts from "../components/TrendingProducts.vue";
import Top from "../components/Top.vue";

</script>

<style scoped></style>