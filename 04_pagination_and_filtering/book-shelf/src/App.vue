<script setup lang="ts">
import { onMounted } from 'vue';
import { useBooksStore } from './stores/books';
const booksStore = useBooksStore();
const { loadBooks } = booksStore;

onMounted(() => {
  loadBooks()
})
</script>

<template>
  <div class="wrapper">
    <RouterView />
  </div>
</template>

<style scoped>

</style>
