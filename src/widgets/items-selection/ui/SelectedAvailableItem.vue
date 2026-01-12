<script setup lang="ts">
import ItemCard from '@/features/item/ui/ItemCard.vue'
import type { Item } from '@/entities/item/types'

interface Props {
  selectedItem: Item | null
}

const props = defineProps<Props>()

defineEmits<{
  'card-click': []
}>()
</script>

<template>
  <div class="selected-available-item">
    <div class="selected-available-item__header">
      <h3 class="selected-available-item__title">Выбранная вещь</h3>
      <div
        v-if="props.selectedItem"
        class="selected-available-item__status"
        :class="{ 'selected-available-item__status--selected': props.selectedItem }"
      >
        {{ props.selectedItem ? 'Выбрано' : 'Не выбрано' }}
      </div>
    </div>

    <div class="selected-available-item__content">
      <div
        v-if="props.selectedItem"
        class="selected-available-item__card-wrapper"
      >
        <ItemCard
          :item="props.selectedItem"
          :is-selected="true"
          class="selected-available-item__card"
          @click="$emit('card-click')"
        />
      </div>

      <div
        v-else
        class="selected-available-item__empty"
      >
        <div class="selected-available-item__empty-icon">?</div>
        <p class="selected-available-item__empty-text">
          Выберите вещь из доступных
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.selected-available-item {
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
  min-height: 200px;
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

  &__status {
    font-size: 0.875rem;
    padding: var(--space-1) var(--space-3);
    border-radius: var(--radius-full);
    font-weight: 500;
    background-color: var(--color-gray-100);
    color: var(--color-text-secondary);
    border: 1px solid var(--color-gray-200);

    &--selected {
      background-color: var(--color-success-light);
      color: var(--color-success);
      border-color: var(--color-success);
    }
  }

  &__content {
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__card-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  &__card {
    min-width: 160px;
    min-height: 160px;
    padding: var(--space-6);

    :deep(.item-card__name) {
      font-size: 1.25rem;
      font-weight: 600;
    }

    :deep(.item-card__id) {
      font-size: 1rem;
    }
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-4);
    color: var(--color-text-tertiary);
    padding: var(--space-8);
    width: 100%;
  }

  &__empty-icon {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background-color: var(--color-gray-100);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    font-weight: 600;
    color: var(--color-gray-400);
    border: 2px dashed var(--color-gray-300);
  }

  &__empty-text {
    font-style: italic;
    text-align: center;
    max-width: 200px;
    line-height: 1.4;
  }
}
</style>
