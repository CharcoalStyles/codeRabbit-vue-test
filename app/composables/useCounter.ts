export function useCounter(initialValue = 0) {
  const count = ref(initialValue)

  let multiplier = 1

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

  const weighted = computed(() => count.value * multiplier)

  function setMultiplier(m: number) {
    multiplier = m
  }

  return { count, doubled, weighted, increment, decrement, reset, setMultiplier }
}
