<script setup lang="ts">
import { defineProps } from 'vue';
import type { UserBook } from '@/stores/user-books'
import { useUserBookListStore } from '@/stores/user-books'
import BookCard from './BookCard.vue';

const { books } = defineProps<{ books: UserBook[] }>();
const userBooks = useUserBookListStore();

</script>


<template>
  <div>
    <h1>Все книги</h1>
    <div class="list">
      <BookCard v-for="book in books" :key="book.id" :book="book" @click="userBooks.addInUserBooks(book)" />
    </div>
  </div>
</template>

<style scoped>
</style>
