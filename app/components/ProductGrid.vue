<template>
  <div v-if="products.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
  <p v-else class="text-gray-500 text-center py-12 col-span-full">
    No products found matching your criteria.
  </p>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{ products: Product[] }>()
</script>
