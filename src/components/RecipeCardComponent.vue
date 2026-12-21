<script setup>
const props = defineProps({
  category: {
    type: Object,
    required: true
  }
});
</script>

<template>
	<div class="rounded-lg bg-light-surface dark:bg-space-indigo transition duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden cursor-pointer">

	  <div class="aspect-4/3 overflow-hidden">
			<img
			  :src="props.category.strMealThumb"
				:alt="props.category.strMeal"
				loading="lazy"
				class="w-full h-full object-fit"
			>
		</div>

		<div class="my-4 px-3">
		  <span class="px-4 py-1 text-sm rounded-full text-dark bg-lime-cream" >{{ props.category.strCountry }}</span>
			<h3 class="h-14 mt-6 text-ellipsis overflow-hidden">{{ props.category.strMeal }}</h3>
		</div>

	</div>
</template>
