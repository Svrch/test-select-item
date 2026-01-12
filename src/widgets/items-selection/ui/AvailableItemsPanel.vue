<script setup lang="ts">
import ItemCard from '@/features/item/ui/ItemCard.vue'
import type { Item } from '@/entities/item/types'

interface Props {
  items: Item[]
  selectedItem: Item | null
}

const props = defineProps<Props>()

defineEmits<{
  'item-click': [item: Item]
}>()

const isItemSelected = (item: Item): boolean => {
  return props.selectedItem?.id === item.id
}
</script>

<template>
  <div class="available-items-panel">
    <div class="available-items-panel__header">
      <h3 class="available-items-panel__title">Доступные вещи</h3>
      <div class="available-items-panel__selection-info">
        <div
          v-if="selectedItem"
          class="available-items-panel__selected-indicator"
        >
          <span class="available-items-panel__selected-text">
            Выбрано: {{ selectedItem.name }}
          </span>
        </div>
        <span v-else class="available-items-panel__hint">
          (выберите одну вещь)
        </span>
      </div>
    </div>

    <div class="available-items-panel__grid">
      <ItemCard
        v-for="item in items"
        :key="item.id"
        :item="item"
        :is-selected="isItemSelected(item)"
        class="available-items-panel__item"
        @click="$emit('item-click', item)"
      />
    </div>

    <div
      v-if="items.length === 0"
      class="available-items-panel__empty"
    >
      <span class="available-items-panel__empty-text">
        Нет доступных вещей
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.available-items-panel {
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

  &__selected-indicator {
    background-color: var(--color-success-light);
    color: var(--color-success);
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-full);
    border: 1px solid var(--color-success);
    font-weight: 500;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__selected-text {
    font-weight: 600;
  }

  &__hint {
    color: var(--color-text-tertiary);
    font-style: italic;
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
