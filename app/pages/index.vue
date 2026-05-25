<template>
  <div>
    <section class="bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">Welcome to ProductHub</h1>
        <p class="mt-4 text-lg text-indigo-100 max-w-xl mx-auto">
          Discover amazing products curated just for you.
        </p>
        <NuxtLink
          to="/products"
          class="mt-8 inline-block px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
        >
          Browse Products
        </NuxtLink>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 class="text-2xl font-bold text-gray-900 mb-8">Featured Products</h2>
      <ProductGrid v-if="!store.loading" :products="store.items.slice(0, 4)" />
      <p v-else class="text-gray-500">Loading featured products...</p>
    </section>

    <section class="bg-white border-t border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-8">Try Our Counter</h2>
        <p class="text-gray-600 mb-6">This counter is powered by a Pinia store (shared state).</p>
        <div class="flex items-center gap-4">
          <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="store.decrement()">-</button>
          <span class="text-3xl font-bold text-gray-900 min-w-[3rem] text-center">{{ store.count }}</span>
          <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="store.increment()">+</button>
          <button class="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors ml-4" @click="store.reset()">
            Reset
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useProductStore } from '~/stores/products'
import { useCounterStore } from '~/stores/counter'

const store = useProductStore()
const counterStore = useCounterStore()

await store.fetchProducts()
</script>
