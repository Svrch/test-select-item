<script setup lang="ts">
import type { ItemCardProps } from '@/features/item/types'

defineProps<ItemCardProps>()
defineEmits<{
  click: []
}>()
</script>

<template>
  <div
    :class="['item-card', { 'item-card--selected': isSelected }]"
    @click="$emit('click')"
    role="button"
  >
    <div class="item-card__content">
      <div class="item-card__name">{{ item.name }}</div>
      <div class="item-card__id">ID: {{ item.id }}</div>
    </div>
  </div>
</template>

<style scoped>
.item-card {
  position: relative;
  background-color: var(--color-item-bg);
  border: 2px solid var(--color-item-border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  cursor: pointer;
  transition: all var(--transition-normal);
  user-select: none;
  box-shadow: var(--shadow-item);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-width: 120px;
  min-height: 120px;
  overflow: hidden;

  &:hover {
    background-color: var(--color-item-bg-hover);
    border-color: var(--color-border-hover);
    box-shadow: var(--shadow-item-hover);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    transition: transform var(--transition-fast);
  }

  &:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }

  &--selected {
    background-color: var(--color-item-bg-selected);
    border-color: var(--color-item-border-selected);
    box-shadow: var(--shadow-item-selected);

    &:hover {
      background-color: var(--color-primary-100);
      border-color: var(--color-primary-400);
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    width: 100%;
  }

  &__name {
    font-weight: 500;
    color: var(--color-text-primary);
    font-size: 1rem;
    line-height: 1.25;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
  }

  &__id {
    font-size: 0.875rem;
    color: var(--color-text-tertiary);
    line-height: 1;
  }
}
</style>
