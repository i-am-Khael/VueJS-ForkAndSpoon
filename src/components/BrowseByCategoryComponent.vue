<script setup>
import { ref } from 'vue';
import LoadingComponent from './LoadingComponent.vue';

const props = defineProps({
  categories: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(['selected-category']);

const selectedCategory = ref('Beef');

const selectCategory = (category) => {
  selectedCategory.value = category;
  emit('selected-category', category);
}

</script>

<template>
  <section class="container mx-auto py-6">

    <div class="px-4">
      <h2 class="text-3xl">Browse by category</h2>
      <p class="text-md">Good food, less guesswork.</p>
    </div>

    <LoadingComponent
      v-if="props.loading"
      text="Loading categories.."
    />

    <div
      v-else
      class="w-full px-4 py-6 overflow-x-scroll inline-flex items-center gap-4"
    >
      <button
        v-for="category in props.categories"
        :key="category.idCategory"
        @click="selectCategory(category.strCategory)"
        :class="selectedCategory === category.strCategory ? 'bg-verdigris text-light' : 'bg-light-surface dark:bg-space-indigo'"
        class="px-4 py-2 flex-[0_0_auto] rounded-full cursor-pointer hover:bg-verdigris hover:text-light"
        type="button"
      >
        {{ category.strCategory }}
      </button>
    </div>

  </section>
</template>
