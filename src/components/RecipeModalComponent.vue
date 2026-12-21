 <script setup>
import LoadingComponent from './LoadingComponent.vue';
import { CircleX, Tv } from '@lucide/vue';

const props = defineProps({
  loading: {
    type: Boolean,
    required: true,
    default: true
  },
  recipe: {
    type: Object,
    required: true
  }
})

const emit = defineEmits('close-modal');

</script>

<template>
	<section
	  @click.self="emit('close-modal')"
	  class="w-full h-screen pt-18 fixed top-0 left-0 flex items-center justify-center inset-0 z-20 bg-dark/60 cursor-pointer"
	>

	  <LoadingComponent v-if="props.loading" />

		<div v-else class="w-full max-w-4xl max-h-[95%] mx-4 rounded bg-light dark:bg-space-indigo dark:text-light overflow-y-scroll shadow-md text-space-indigo relative">

		  <div
				@click="emit('close-modal')"
			  class="w-11 h-11 m-2 absolute top-0 right-0 flex items-center justify-center rounded-full text-light bg-punch-red cursor-pointer"
			>
				<CircleX size="35"/>
			</div>

		  <img
        :src="props.recipe.strMealThumb"
      	:alt="props.recipe.strMeal"
      	class="w-full max-h-103 object-fit"
      >

      <div class="p-4">
        <h2 class="text-4xl">{{ props.recipe.strMeal }}</h2>
        <div class="mt-2 flex flex-wrap items-center gap-2 sm:gap-3">
          <span class="px-4 py-1 rounded-full text-light bg-tiger-flame">{{ props.recipe.strCountry }}</span>
          <span class="px-4 py-1 rounded-full text-light bg-verdigris">{{ props.recipe.strCategory }}</span>
          <a
            :href="props.recipe.strYoutube"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center gap-2 text-punch-red transition duration-400 hover:translate-x-1"
          >
            <span>Watch recipe video</span>
            <Tv/>
          </a>
        </div>
      </div>

      <div class="w-full p-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <h3 class="text-xl">Ingredients</h3>
          <div
            v-for="ingredient, index in props.recipe.ingredients"
            :key="index"
          >
            <div class="w-full mt-4 pb-2 flex items-center justify-between border-b border-dark/15 dark:border-light/15" >
              <span>{{ ingredient.ingredient }}</span>
              <span>{{ ingredient.measure }}</span>
            </div>
          </div>
        </div>
        <div class="mt-6 sm:mt-0">
          <h4 class="mb-4 text-xl">Method</h4>
          <p class="leading-[1.75] whitespace-pre-line">{{ props.recipe.strInstructions }}</p>
        </div>
      </div>

    </div>

	</section>
</template>
