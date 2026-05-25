import { defineStore } from 'pinia'
import type { Product } from '~/types/product'

export const useProductStore = defineStore('products', () => {
  const items = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      items.value = await $fetch('/api/products')
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch products'
    } finally {
      loading.value = false
    }
  }

  async function fetchProduct(id: number): Promise<Product | null> {
    loading.value = true
    error.value = null
    try {
      const product = await $fetch(`/api/products/${id}`)
      return product as Product
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch product'
      return null
    } finally {
      loading.value = false
    }
  }

  const categories = computed(() => [...new Set(items.value.map(p => p.category))])

  return { items, loading, error, categories, fetchProducts, fetchProduct }
})
