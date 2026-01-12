<script setup lang="ts">
import ItemCard from '@/features/item/ui/ItemCard.vue'
import { computed } from 'vue'
import type { Item } from '@/entities/item/types'
import { MAX_SELECTED_USER_ITEMS } from '@/widgets/items-selection/lib/constants.ts'

interface Props {
  items: Item[]
  selectedItems: Item[]
}

const props = defineProps<Props>()

defineEmits<{
  'item-click': [item: Item]
}>()

const selectedCount = computed(() => props.selectedItems.length)

const isItemSelected = (item: Item): boolean => {
  return props.selectedItems.some((selectedItem) => selectedItem.id === item.id)
}
</script>

<template>
  <div class="user-items-panel">
    <div class="user-items-panel__header">
      <h3 class="user-items-panel__title">Ваши вещи</h3>
      <div class="user-items-panel__selection-info">
        <span class="user-items-panel__count">
          Выбрано: {{ selectedCount }}/ {{ MAX_SELECTED_USER_ITEMS }}
        </span>
        <span
          v-if="selectedCount >= MAX_SELECTED_USER_ITEMS"
          class="user-items-panel__limit-reached"
        >
          (Лимит достигнут)
        </span>
      </div>
    </div>

    <div class="user-items-panel__grid">
      <ItemCard
        v-for="item in items"
        :key="item.id"
        :item="item"
        :is-selected="isItemSelected(item)"
        class="user-items-panel__item"
        @click="$emit('item-click', item)"
      />
    </div>

    <div
      v-if="items.length === 0"
      class="user-items-panel__empty"
    >
      <span class="user-items-panel__empty-text">
        У вас пока нет вещей
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.user-items-panel {
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  height: 100%;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--color-border);
  }

  &__title {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--color-text-primary);
    margin: 0;
  }

  &__selection-info {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    font-size: 0.875rem;
  }

  &__count {
    color: var(--color-text-secondary);
    font-weight: 500;
  }

  &__limit-reached {
    color: var(--color-error);
    font-weight: 600;
    background-color: var(--color-error-light);
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-error);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: var(--space-4);
    flex-grow: 1;
    align-content: start;
  }

  &__item {
    &:hover {
      transform: translateY(-4px);
    }
  }

  &__empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    min-height: 200px;
  }

  &__empty-text {
    color: var(--color-text-tertiary);
    font-style: italic;
    text-align: center;
    padding: var(--space-6);
  }
}
</style>
