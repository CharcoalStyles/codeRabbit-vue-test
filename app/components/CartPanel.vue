<template>
  <Teleport to="body">
    <Transition name="panel">
      <div v-if="open" class="fixed inset-0 z-50 flex">
        <div class="fixed inset-0 bg-black/40" @click="$emit('close')" />
        <div class="relative ml-auto w-full max-w-md bg-white shadow-xl flex flex-col h-full">
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-900">Shopping Cart</h2>
            <button class="text-gray-400 hover:text-gray-600 transition-colors" @click="$emit('close')">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div v-if="cart.items.length === 0" class="flex-1 flex items-center justify-center text-gray-400 px-6">
            Your cart is empty.
          </div>

          <div v-else class="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            <div v-for="item in cart.items" :key="item.product.id" class="flex gap-4 py-4 border-b border-gray-100 last:border-0">
              <img :src="item.product.image" :alt="item.product.title" class="w-20 h-20 object-cover rounded-lg shrink-0" />
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium text-gray-900 truncate">{{ item.product.title }}</h3>
                <p class="text-sm text-gray-500 mt-1">${{ item.product.price.toFixed(2) }}</p>
                <div class="flex items-center gap-2 mt-2">
                  <button
                    class="w-7 h-7 flex items-center justify-center rounded border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
                    @click="cart.updateQuantity(item.product.id, item.quantity - 1)"
                  >
                    &minus;
                  </button>
                  <span class="text-sm font-medium text-gray-900 w-6 text-center">{{ item.quantity }}</span>
                  <button
                    class="w-7 h-7 flex items-center justify-center rounded border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
                    @click="cart.addItem(item.product)"
                  >
                    +
                  </button>
                </div>
              </div>
              <div class="text-right shrink-0">
                <p class="text-sm font-semibold text-gray-900">${{ (item.product.price * item.quantity).toFixed(2) }}</p>
                <button class="text-xs text-red-500 hover:text-red-700 mt-2 transition-colors" @click="cart.removeItem(item.product.id)">
                  Remove
                </button>
              </div>
            </div>
          </div>

          <div v-if="cart.items.length > 0" class="border-t border-gray-200 px-6 py-4 space-y-3">
            <div class="flex justify-between text-base font-semibold text-gray-900">
              <span>Total</span>
              <span>${{ cart.totalPrice.toFixed(2) }}</span>
            </div>
            <NuxtLink
              to="/checkout"
              class="block w-full text-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              @click="$emit('close')"
            >
              Checkout
            </NuxtLink>
            <button
              class="block w-full text-center px-6 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              @click="cart.clearCart()"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

defineProps<{ open: boolean }>()
defineEmits<{ close: [] }>()

const cart = useCartStore()
</script>

<style scoped>
.panel-enter-active,
.panel-leave-active {
  transition: opacity 0.2s ease;
}
.panel-enter-active > div:last-child,
.panel-leave-active > div:last-child {
  transition: transform 0.3s ease;
}
.panel-enter-from,
.panel-leave-to {
  opacity: 0;
}
.panel-enter-from > div:last-child,
.panel-leave-to > div:last-child {
  transform: translateX(100%);
}
</style>
