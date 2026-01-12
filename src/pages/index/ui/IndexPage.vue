<script setup lang="ts">
import ItemsSelection from '@/widgets/items-selection/ui/ItemsSelection.vue'
import { MAX_SELECTED_USER_ITEMS } from '@/widgets/items-selection/lib/constants.ts'
</script>

<template>
  <main class="main-page">
    <div class="main-page__container">
      <header class="main-page__header">
        <h1 class="main-page__title">Выбор вещей</h1>
        <p class="main-page__subtitle">
          Выберите до {{MAX_SELECTED_USER_ITEMS}} вещей из вашей коллекции и одну вещь из доступных
        </p>
      </header>

      <ItemsSelection class="main-page__widget" />
    </div>
  </main>
</template>

<style scoped lang="scss">
.main-page {
  min-height: 100vh;
  background-color: var(--color-bg);
  padding: var(--space-8) var(--space-6);

  &__container {
    max-width: 1200px;
    margin: 0 auto;
  }

  &__header {
    text-align: center;
    margin-bottom: var(--space-8);
    padding-bottom: var(--space-6);
    border-bottom: 1px solid var(--color-border);
  }

  &__title {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--color-text-primary);
    margin-bottom: var(--space-3);
    background: linear-gradient(135deg, var(--color-primary-600), var(--color-primary-800));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  &__subtitle {
    font-size: 1.125rem;
    color: var(--color-text-secondary);
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
  }

  &__widget {
    animation: fade-in 0.5s ease-out;
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
