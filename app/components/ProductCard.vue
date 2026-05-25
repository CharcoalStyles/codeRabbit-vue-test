<template>
  <NuxtLink :to="`/products/${product.id}`" class="block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col cursor-pointer">
    <img
      :src="product.image"
      :alt="product.title"
      class="w-full h-48 object-cover"
      loading="lazy"
    />
    <div class="p-4 flex flex-col flex-1">
      <span class="text-xs font-medium text-indigo-600 uppercase tracking-wide">{{ product.category }}</span>
      <h3 class="mt-1 text-lg font-semibold text-gray-900">{{ product.title }}</h3>
      <p class="mt-1 text-sm text-gray-500 line-clamp-2 flex-1">{{ product.description }}</p>
      <div class="mt-3 flex items-center justify-between">
        <span class="text-xl font-bold text-gray-900">${{ product.price.toFixed(2) }}</span>
        <div v-if="inCart" class="flex items-center gap-1">
          <button
            class="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors text-sm"
            @click.stop="cart.updateQuantity(product.id, quantity - 1)"
          >
            &minus;
          </button>
          <span class="text-sm font-bold text-gray-900 w-6 text-center">{{ quantity }}</span>
          <button
            class="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors text-sm"
            @click.stop="cart.addItem(product)"
          >
            +
          </button>
        </div>
        <button
          v-else
          class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          @click.stop="cart.addItem(product)"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'
import { useCartStore } from '~/stores/cart'

const props = defineProps<{ product: Product }>()

const cart = useCartStore()

const cartItem = computed(() => cart.items.find(i => i.product.id === props.product.id))
const inCart = computed(() => !!cartItem.value)
const quantity = computed(() => cartItem.value?.quantity ?? 0)
</script>
