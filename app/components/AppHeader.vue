<template>
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <NuxtLink to="/" class="text-xl font-bold text-gray-900 tracking-tight">
          ProductHub
        </NuxtLink>
        <div class="flex items-center gap-6">
          <nav class="flex gap-6">
            <NuxtLink to="/" class="text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </NuxtLink>
            <NuxtLink to="/products" class="text-gray-600 hover:text-gray-900 transition-colors">
              Products
            </NuxtLink>
            <NuxtLink to="/about" class="text-gray-600 hover:text-gray-900 transition-colors">
              About
            </NuxtLink>
          </nav>
          <button class="relative text-gray-600 hover:text-gray-900 transition-colors" @click="cartOpen = true">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span v-if="cart.totalItems > 0" class="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {{ cart.totalItems }}
            </span>
          </button>
        </div>
      </div>
    </div>
    <CartPanel :open="cartOpen" @close="cartOpen = false" />
  </header>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const cartOpen = ref(false)
</script>
