<script setup>
import { Globe } from '@lucide/vue';
const year = new Date().getFullYear();
</script>

<template>
  <footer class="w-full border-t border-dark/20 bg-light-surface text-space-indigo dark:bg-space-indigo dark:text-light">
    <div class="container mx-auto px-4 py-6 flex flex-col gap-4">

       <div class="flex flex-col sm:flex-row items-center sm:justify-between">
        <div class="inline-flex items-center justify-center gap-3">
          <img
            class="w-8 h-8"
            src="https://cdn2.iconfinder.com/data/icons/food-vol-5-1/96/240-512.png"
            alt="Fork-And-Spoon-Logo"
          >
          <h1 class="text-logo text-xl">Fork And Spoon</h1>
        </div>
        <span class="text-lg sm:text-xl font-medium">&copy; {{ year }}</span>
      </div>

      <div class="flex flex-col sm:flex-row sm:justify-between items-center gap-3">
        <p class="text-center sm:text-left">Hobby project of Michael Casals.</p>
        <div class="inline-flex items-center justify-center gap-4">
          <a href="https://github.com/i-am-Khael/" target="_blank" rel="noopener noreferrer" class="text-2xl">
            <i class="devicon-github-original"></i>
          </a>
          <a href="https://michaelcasals.dev/" target="_blank" rel="noopener noreferrer">
            <Globe/>
          </a>
        </div>
      </div>

    </div>
  </footer>
</template>
