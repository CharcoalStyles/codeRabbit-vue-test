<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <NuxtLink to="/products" class="text-indigo-600 hover:underline mb-8 inline-block">
      &larr; Back to Products
    </NuxtLink>

    <div v-if="loading" class="text-center py-12 text-gray-500">Loading product...</div>

    <div v-else-if="error" class="text-center py-12 text-red-500">{{ error }}</div>

    <div v-else-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <img :src="product.image" :alt="product.title" class="w-full rounded-xl shadow-sm" />
      <div>
        <span class="text-sm font-medium text-indigo-600 uppercase tracking-wide">{{ product.category }}</span>
        <h1 class="mt-2 text-3xl font-bold text-gray-900">{{ product.title }}</h1>
        <p class="mt-4 text-gray-600 leading-relaxed">{{ product.description }}</p>
        <p class="mt-6 text-3xl font-bold text-gray-900">${{ product.price.toFixed(2) }}</p>
        <div v-if="inCart" class="mt-8 flex items-center gap-4">
          <button
            class="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors text-lg"
            @click="cart.updateQuantity(product.id, quantity - 1)"
          >
            &minus;
          </button>
          <span class="text-2xl font-bold text-gray-900 min-w-[2.5rem] text-center">{{ quantity }}</span>
          <button
            class="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors text-lg"
            @click="cart.addItem(product)"
          >
            +
          </button>
          <span class="text-sm text-gray-400 ml-2">in cart</span>
        </div>
        <button
          v-else
          class="mt-8 w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          @click="cart.addItem(product)"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'
import { useCartStore } from '~/stores/cart'

definePageMeta({ keepalive: true })

const route = useRoute()
const id = computed(() => Number(route.params.id))

const cart = useCartStore()

const cartItem = computed(() => cart.items.find(i => i.product.id === id.value))
const inCart = computed(() => !!cartItem.value)
const quantity = computed(() => cartItem.value?.quantity ?? 0)

const product = ref<Product | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

watch(id, async (newId) => {
  loading.value = true
  error.value = null
  try {
    product.value = await $fetch(`/api/products/${newId}`)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Product not found'
  } finally {
    loading.value = false
  }
}, { immediate: true })

</script>
