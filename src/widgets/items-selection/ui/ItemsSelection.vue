<script setup lang="ts">
import SelectedUserItems from './SelectedUserItems.vue'
import SelectedAvailableItem from './SelectedAvailableItem.vue'
import UserItemsPanel from './UserItemsPanel.vue'
import AvailableItemsPanel from './AvailableItemsPanel.vue'
import { useItemsStore } from '@/widgets/items-selection/store/useItemsStore.ts'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

const store = useItemsStore()
const { userItems,
  availableItems,
  selectedUserItems,
  selectedAvailableItem,
  selectedUserItemsCount } = storeToRefs(store)

const { toggleUserItem, selectAvailableItem, removeSelectedUserItem, clearAllSelections } = store

const hasSelections = computed(() => {
  return selectedUserItemsCount.value > 0 || selectedAvailableItem.value !== null
})

const removeUserItem = (itemId: number) => {
  removeSelectedUserItem(itemId)
}

const clearAvailableSelection = () => {
  selectAvailableItem(null)
}
</script>

<template>
  <div class="items-selection">
    <div class="items-selection__top">
      <SelectedUserItems
        :selected-items="selectedUserItems"
        class="items-selection__top-left"
        @item-click="removeUserItem"
      />
      <SelectedAvailableItem
        :selected-item="selectedAvailableItem"
        class="items-selection__top-right"
        @card-click="clearAvailableSelection"
      />
    </div>

    <div class="items-selection__bottom">
      <UserItemsPanel
        :items="userItems"
        :selected-items="selectedUserItems"
        class="items-selection__bottom-left"
        @item-click="toggleUserItem"
      />
      <AvailableItemsPanel
        :items="availableItems"
        :selected-item="selectedAvailableItem"
        class="items-selection__bottom-right"
        @item-click="selectAvailableItem"
      />
    </div>

    <div class="items-selection__controls">
      <button
        class="items-selection__clear-btn"
        @click="clearAllSelections"
        :disabled="!hasSelections"
      >
        Очистить всё
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.items-selection {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-6);

  &__top {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: var(--space-6);
    min-height: 220px;

    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
      gap: var(--space-5);
    }
  }

  &__top-left,
  &__top-right {
    height: 100%;
  }

  &__bottom {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-6);
    min-height: 300px;

    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
      gap: var(--space-5);
    }
  }

  &__bottom-left,
  &__bottom-right {
    height: 100%;
  }

  &__controls {
    display: flex;
    justify-content: center;
    padding-top: var(--space-5);
    border-top: 1px solid var(--color-border);
  }

  &__clear-btn {
    background-color: var(--color-error-light);
    color: var(--color-error);
    border: 2px solid var(--color-error);
    border-radius: var(--radius-lg);
    padding: var(--space-3) var(--space-6);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-normal);
    display: flex;
    align-items: center;
    gap: var(--space-2);

    &:hover:not(:disabled) {
      background-color: var(--color-error);
      color: var(--color-white);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      background-color: var(--color-gray-100);
      color: var(--color-text-tertiary);
      border-color: var(--color-gray-300);
    }

    &::before {
      content: '×';
      font-size: 1.25rem;
      font-weight: bold;
    }
  }
}
</style>
