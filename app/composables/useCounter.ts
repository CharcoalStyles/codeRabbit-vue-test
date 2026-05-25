export function useCounter(initialValue = 0) {
  const count = ref(initialValue)

  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = initialValue
  }

  const doubled = computed(() => count.value * 2)

  return { count, doubled, increment, decrement, reset }
}
