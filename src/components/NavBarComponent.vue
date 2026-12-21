<script setup>
import { Sun, Moon } from '@lucide/vue';

const props = defineProps({
  isDark: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['toggle-dark']);

</script>

<template>
<header class="w-full sticky top-0 bg-light-surface text-space-indigo dark:bg-space-indigo dark:text-light shadow-xl shadow-dark/20 dark:shadow-dark/50 z-50">
  <nav class="container mx-auto px-4 py-3 flex items-center justify-between">
    <div class="inline-flex items-center justify-center gap-3">
      <img
        class="w-12 h-12"
        src="https://cdn2.iconfinder.com/data/icons/food-vol-5-1/96/240-512.png"
        alt="Fork-And-Spoon-Logo"
      >
      <h1 class="text-logo text-2xl">Fork And Spoon</h1>
    </div>
    <div class="inline-flex items-center justify-center cursor-pointer" @click="emit('toggle-dark')">
      <Sun v-if="props.isDark"/>
      <Moon v-else/>
    </div>
  </nav>
</header>
</template>
