<script setup>
import { useDataStore } from '@/stores/data';
import { storeToRefs } from 'pinia';
import LoadingComponent from './LoadingComponent.vue';
import RecipeCardComponent from './RecipeCardComponent.vue';

const store = useDataStore();
const { byCategory } = storeToRefs(store);

const props = defineProps({
  loading: {
    type: Boolean,
    default: true
  },
  category: {
    type: String,
    required: true,
  },
  recipes: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['view-recipe']);

</script>

<template>
  <section class="container mx-auto">

    <LoadingComponent
      v-if="props.loading"
      text="Loading recipes.."
    />

    <div v-else>

      <h2 class="px-4 py-4 text-2xl" >Explore {{ props.category.toLowerCase() }} recipes.</h2>

      <div class="my-6 px-4 grid grid-cols-1 sm:grid-cols-4 items-center gap-4">
        <RecipeCardComponent
          v-for="item in byCategory"
          :key="item.idMeal"
          :category="item"
          @click="emit('view-recipe', item.idMeal)"
        />
      </div>

    </div>

  </section>
</template>
