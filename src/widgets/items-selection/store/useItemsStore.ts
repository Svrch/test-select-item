import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  AVAILABLE_ITEMS,
  MAX_SELECTED_USER_ITEMS,
  USER_ITEMS,
} from '@/widgets/items-selection/lib/constants.ts'
import type { Item } from '@/entities/item/types'

export const useItemsStore = defineStore('items', () => {
  const userItems = ref<Item[]>(USER_ITEMS)
  const availableItems = ref<Item[]>(AVAILABLE_ITEMS)
  const selectedUserItems = ref<Item[]>([])
  const selectedAvailableItem = ref<Item | null>(null)

  const selectedUserItemsCount = computed(() => selectedUserItems.value.length)
  const canSelectMoreUserItems = computed(
    () => selectedUserItemsCount.value < MAX_SELECTED_USER_ITEMS,
  )

  const toggleUserItem = (item: Item) => {
    const index = selectedUserItems.value.findIndex((i) => i.id === item.id)

    if (index !== -1) {
      // Убрать если уже выбран
      selectedUserItems.value.splice(index, 1)
    } else {
      if (canSelectMoreUserItems.value) {
        selectedUserItems.value.push(item)
      }
    }
  }

  const selectAvailableItem = (item: Item | null) => {
    selectedAvailableItem.value = item
  }

  const removeSelectedUserItem = (itemId: number) => {
    const index = selectedUserItems.value.findIndex((i) => i.id === itemId)
    if (index !== -1) {
      selectedUserItems.value.splice(index, 1)
    }
  }

  const clearAllSelections = () => {
    selectedUserItems.value = []
    selectedAvailableItem.value = null
  }

  return {
    userItems,
    availableItems,
    selectedUserItems,
    selectedAvailableItem,

    selectedUserItemsCount,
    canSelectMoreUserItems,

    toggleUserItem,
    selectAvailableItem,
    removeSelectedUserItem,
    clearAllSelections,
  }
})
