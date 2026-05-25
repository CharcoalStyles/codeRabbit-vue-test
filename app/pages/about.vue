<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-3xl font-bold text-gray-900 mb-4">About ProductHub</h1>
    <p class="text-gray-600 max-w-2xl mb-12">
      ProductHub is a demo Nuxt application showcasing a product catalog with reusable components,
      Pinia stores, and composables. Built to demonstrate modern Vue &amp; Nuxt patterns.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Pinia Store Counter</h2>
        <p class="text-sm text-gray-500 mb-4">This counter's state is shared across all pages (open Home and you'll see the same value).</p>
        <div class="flex items-center gap-4">
          <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="store.decrement()">-</button>
          <span class="text-3xl font-bold text-gray-900 min-w-[3rem] text-center">{{ store.count }}</span>
          <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="store.increment()">+</button>
          <button class="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors ml-4" @click="store.reset()">
            Reset
          </button>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Composable Counter</h2>
        <p class="text-sm text-gray-500 mb-4">This counter uses a composable — each instance is independent (try adding another on this page).</p>
        <div class="flex items-center gap-4">
          <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="localCounter.decrement()">-</button>
          <span class="text-3xl font-bold text-gray-900 min-w-[3rem] text-center">{{ localCounter.count.value }}</span>
          <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="localCounter.increment()">+</button>
          <button class="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors ml-4" @click="localCounter.reset()">
            Reset
          </button>
        </div>
        <p class="mt-3 text-sm text-gray-400">Doubled: <strong>{{ localCounter.doubled.value }}</strong></p>
        <p class="mt-1 text-sm text-gray-400">Weighted: <strong>{{ localCounter.weighted.value }}</strong>
          <button class="text-indigo-600 hover:underline ml-2 text-xs" @click="localCounter.setMultiplier(3)">x3</button>
          <button class="text-indigo-600 hover:underline ml-1 text-xs" @click="localCounter.setMultiplier(5)">x5</button>
        </p>
      </div>
    </div>

    <div class="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">Second Composable Counter</h2>
      <p class="text-sm text-gray-500 mb-4">Starts at 10 — completely isolated from the first composable counter above.</p>
      <div class="flex items-center gap-4">
        <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="secondCounter.decrement()">-</button>
        <span class="text-3xl font-bold text-gray-900 min-w-[3rem] text-center">{{ secondCounter.count.value }}</span>
        <button class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors" @click="secondCounter.increment()">+</button>
        <button class="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors ml-4" @click="secondCounter.reset()">
          Reset
        </button>
      </div>
      <p class="mt-3 text-sm text-gray-400">Doubled: <strong>{{ secondCounter.doubled.value }}</strong></p>
      <p class="mt-1 text-sm text-gray-400">Weighted: <strong>{{ secondCounter.weighted.value }}</strong>
        <button class="text-indigo-600 hover:underline ml-2 text-xs" @click="secondCounter.setMultiplier(10)">x10</button>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '~/stores/counter'
import { useCounter } from '~/composables/useCounter'

const store = useCounterStore()
const localCounter = useCounter()
const secondCounter = useCounter(10)
</script>
