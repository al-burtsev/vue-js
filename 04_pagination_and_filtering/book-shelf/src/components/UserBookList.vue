<script setup lang="ts">
import { defineProps, computed } from 'vue';
import type { UserBook } from '@/stores/user-books'
import { useUserBookListStore } from '@/stores/user-books'
import BookCard from './BookCard.vue';
import { BookStatus } from '@/stores/user-books';

const { userBooks } = defineProps<{ userBooks: UserBook[] }>();
const userBooksStore = useUserBookListStore();

const notReadingBooksCount = computed(() => {
  return userBooks.filter(book => book.status === BookStatus.PLANNING).length;
});

const readingBooksCount = computed(() => {
  return userBooks.filter(book => book.status === BookStatus.READING).length;
});

const readBooksCount = computed(() => {
  return userBooks.filter(book => book.status === BookStatus.READ).length;
});
</script>


<template>
  <div class="user-books">
    <h2>Выбранные книги:</h2>
    <ul class="user-books__statuses">
      <li>Собираюсь прочитать: {{ notReadingBooksCount }}</li>
      <li>Читаю сейчас: {{ readingBooksCount }}</li>
      <li>Прочитано: {{ readBooksCount }}</li>
    </ul>
    
    <div class="list">
      <BookCard @click="userBooksStore.removeFromUserBooks(book)" v-for="book in userBooks" :key="book.id"
        :book="book" />
    </div>

  </div>
</template>

<style scoped>
.user-books {
  margin-bottom: 3rem;
}

.user-books__statuses {
  display: flex;
  gap: 1rem;
  margin: 0;
  margin-bottom: 1rem;
  padding: 0;
  padding-top: 1rem;
  list-style: none;
}
</style>
