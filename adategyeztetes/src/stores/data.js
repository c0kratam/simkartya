import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useDataStore = defineStore('data', () => {
  const cards = ref(0)
  const filteredCards = ref()

  function filterByStatus(status){    
    filteredCards.value = status === "undefined" ? cards.value : cards.value.filter(c => c.status === status)
  }
  return { cards, filteredCards, filterByStatus}
})
