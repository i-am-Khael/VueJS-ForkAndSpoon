<script setup>
const props = defineProps({
  loading: {
    type: Boolean,
    default: true
  },
  text: {
    type: String,
    default: 'Loading...'
  }
});
</script>

<template>
  <div v-if="props.loading" class="w-full py-8 flex items-center justify-center">
    <span class="h-4.5 w-4.5 mr-2 inline-block align-[-4px] rounded-full border-2 border-dark dark:border-light border-t-punch-red dark:border-t-punch-red animate-[spin_0.75s_linear_infinite]"></span>
    <span>{{ props.text }}</span>
  </div>
</template>
