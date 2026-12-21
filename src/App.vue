<script setup>
import { useDarkMode } from './composables/useDarkMode';
import NavBarComponent from './components/NavBarComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
const { isDark, toggleDark } = useDarkMode();
</script>

<template>
  <NavBarComponent :is-dark="isDark" @toggle-dark="toggleDark" />
  <main class="w-full min-h-screen py-6 bg-light text-space-indigo dark:bg-dark dark:text-light-surface">
    <RouterView/>
  </main>
  <FooterComponent/>
</template>
