<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-3xl font-bold text-gray-900 mb-2">Products</h1>
    <p class="text-gray-500 mb-8">Browse our full catalog below.</p>

    <div class="mb-8">
      <SearchBar
        v-model:query="search.query.value"
        v-model:category="search.selectedCategory.value"
        :categories="store.categories"
      />
      <p v-if="search.query.value || search.selectedCategory.value" class="mt-2 text-sm text-gray-500">
        Showing {{ search.filtered.value.length }} of {{ store.items.length }} products
        <button class="text-indigo-600 hover:underline ml-2" @click="search.clearFilters()">
          Clear filters
        </button>
      </p>
    </div>

    <div v-if="store.loading" class="text-center py-12 text-gray-500">
      Loading products...
    </div>
    <ProductGrid v-else :products="search.filtered.value" />
  </div>
</template>

<script setup lang="ts">
import { useProductStore } from '~/stores/products'
import { useProductSearch } from '~/composables/useProductSearch'

const store = useProductStore()
await store.fetchProducts()

const search = useProductSearch(toRef(store, 'items'))
</script>
