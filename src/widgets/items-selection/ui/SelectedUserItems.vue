<script setup lang="ts">
import ItemCard from '@/features/item/ui/ItemCard.vue'
import type { Item } from '@/entities/item/types'
import { computed } from 'vue'
import { MAX_SELECTED_USER_ITEMS } from '@/widgets/items-selection/lib/constants.ts'

interface Props {
  selectedItems: Item[]
}

const props = defineProps<Props>()

defineEmits<{
  'item-click': [id: number]
}>()

const selectedItemsCount = computed(() => props.selectedItems.length)
</script>

<template>
  <div class="selected-user-items">
    <div class="selected-user-items__header">
      <h3 class="selected-user-items__title">Выбрано вещей</h3>
      <div class="selected-user-items__counter">
        {{ selectedItemsCount }}/ {{ MAX_SELECTED_USER_ITEMS }}
      </div>
    </div>

    <div class="selected-user-items__list">
      <ItemCard
        v-for="(item, index) in selectedItems"
        :key="item.id"
        :item="item"
        :class="'selected-user-items__item'"
        @click="$emit('item-click', item.id)"
      >
        <div class="selected-user-items__order">
          {{ index + 1 }}
        </div>
      </ItemCard>

      <div
        v-if="selectedItemsCount === 0"
        class="selected-user-items__empty"
      >
        <span class="selected-user-items__empty-text">
          Выберите вещи из вашей коллекции
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.selected-user-items {
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
  min-height: 200px;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);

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

  &__counter {
    background-color: var(--color-primary-50);
    color: var(--color-primary-700);
    font-weight: 600;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-full);
    font-size: 0.875rem;
    border: 1px solid var(--color-primary-200);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: var(--space-3);
    flex-grow: 1;
    align-content: start;
  }

  &__item {
    position: relative;
    min-width: 0;
    min-height: 90px;
    padding: var(--space-3);
  }

  &__order {
    position: absolute;
    top: -6px;
    right: -6px;
    background-color: var(--color-primary-500);
    color: var(--color-white);
    font-size: 0.75rem;
    font-weight: 600;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--color-surface);
  }

  &__empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    grid-column: 1 / -1;
  }

  &__empty-text {
    color: var(--color-text-tertiary);
    font-style: italic;
    text-align: center;
    padding: var(--space-6);
  }
}
</style>
