import type { Product } from '~/types/product'

export function useProductSearch(products: Ref<Product[]>) {
  const query = ref('')
  const selectedCategory = ref('')

  const filtered = computed(() => {
    let result = products.value

    if (query.value) {
      const q = query.value.toLowerCase()
      result = result.filter(
        p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      )
    }

    if (selectedCategory.value) {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    return result
  })

  function clearFilters() {
    query.value = ''
    selectedCategory.value = ''
  }

  return { query, selectedCategory, filtered, clearFilters }
}
