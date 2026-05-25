<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

    <div v-if="cart.items.length === 0">
      <p class="text-gray-500 mb-4">Your cart is empty.</p>
      <NuxtLink to="/products" class="text-indigo-600 hover:underline">Browse Products</NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-5 gap-12">
      <div class="lg:col-span-3">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Shipping Details</h2>
        <form @submit.prevent="placeOrder">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input v-model="name" type="text" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input v-model="email" type="email" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input v-model="address" type="text" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input v-model="city" type="text" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                <input v-model="zip" type="text" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            :disabled="submitting"
            class="mt-8 w-full px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {{ submitting ? 'Placing Order...' : `Place Order — $${cart.totalPrice.toFixed(2)}` }}
          </button>

          <p v-if="ordered" class="mt-4 text-green-600 font-medium text-center">
            Order placed successfully! Thank you, {{ name }}.
          </p>
        </form>
      </div>

      <div class="lg:col-span-2">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
        <div class="bg-gray-50 rounded-xl p-6 space-y-4">
          <div v-for="item in cart.items" :key="item.product.id" class="flex justify-between text-sm">
            <span class="text-gray-600 truncate mr-2">
              {{ item.product.title }} <span class="text-gray-400">&times;{{ item.quantity }}</span>
            </span>
            <span class="text-gray-900 font-medium shrink-0">${{ (item.product.price * item.quantity).toFixed(2) }}</span>
          </div>
          <div class="border-t border-gray-200 pt-4 flex justify-between text-base font-semibold text-gray-900">
            <span>Total</span>
            <span>${{ cart.totalPrice.toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()

const name = ref('')
const email = ref('')
const address = ref('')
const city = ref('')
const zip = ref('')
const submitting = ref(false)
const ordered = ref(false)

async function placeOrder() {
  submitting.value = true
  await new Promise(r => setTimeout(r, 1000))
  cart.clearCart()
  ordered.value = true
  submitting.value = false
}
</script>
