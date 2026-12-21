<script setup>
import { ref, onMounted } from 'vue';
import { useDataStore } from '@/stores/data';
import { storeToRefs } from 'pinia';
import BrowseByCategoryComponent from '@/components/BrowseByCategoryComponent.vue';
import RecipeComponent from '@/components/RecipeComponent.vue';
import RecipeModalComponent from '@/components/RecipeModalComponent.vue';

const store = useDataStore();
const { categories, byCategory, byMealId} = storeToRefs(store);
const isLoading = ref(true);
const showModal = ref(false);
const categoryName = ref('Beef');

const selectedCategory = async (category) => {
  categoryName.value = category;
  isLoading.value = true;
  await store.recipesByCategory(category);
  isLoading.value = false;
}

const viewRecipe = async (mealId) => {
  byMealId.value = [];
  showModal.value = true;
  await store.recipeByMealId(mealId);
}

onMounted(async () => {
  isLoading.value = true;
  await store.loadCategories();
  await store.recipesByCategory('Beef');
  isLoading.value = false;
});
</script>

<template>
  <BrowseByCategoryComponent
    :loading="categories.length === 0"
    :categories="categories"
    @selected-category="selectedCategory"
  />

  <RecipeComponent
    v-if="byCategory.length !== 0"
    :loading="isLoading"
    :category="categoryName"
    :recipes="byCategory"
    @view-recipe="viewRecipe"
  />

  <RecipeModalComponent
    v-if="showModal"
    :loading="byMealId.length === 0"
    :recipe="byMealId"
    @close-modal="showModal = false"
  />
</template>
