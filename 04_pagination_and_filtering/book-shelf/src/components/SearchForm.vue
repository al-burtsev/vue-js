<script setup lang="ts">
import { defineEmits, defineProps } from 'vue';
const props = defineProps<{ placeholder: string }>();
const emit = defineEmits(['update:query']);

const onInput = (event: Event) => {
  const input = event.target as HTMLInputElement;
  emit('update:query', input.value);
};
</script>

<template>
  <form action="">
    <input type="text" :placeholder="placeholder" @input="onInput" />
  </form>
</template>

<style scoped></style>
