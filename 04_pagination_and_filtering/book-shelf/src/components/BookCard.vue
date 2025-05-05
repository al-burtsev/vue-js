<script setup lang="ts">
import { defineProps } from 'vue';
import type { UserBook } from '@/stores/user-books'
import { BookStatus } from '@/stores/user-books';
const props = defineProps<{ book: UserBook }>();

const statuses: BookStatus[] = [
  BookStatus.PLANNING,
  BookStatus.READING,
  BookStatus.READ,
];

const statusToggle = (book: UserBook) => {
  const currentIndex = statuses.indexOf(book.status as BookStatus);
  const nextIndex = (currentIndex + 1) % statuses.length;
  book.status = statuses[nextIndex];
};
</script>

<template>
  <div class="book">
    <h2>{{ book.Title }}</h2>
    <h3>Stephen King</h3>

    <hr>

    <p>Год издания: {{ book.Year }}</p>
    <p>Издательство: {{ book.Publisher }}</p>
    <p>ISBN: {{ book.ISBN }}</p>
    <p>Количетсво страниц: {{ book.Pages }}</p>

    <span class="book__status" v-if="book.status" @click.stop="statusToggle(book)"> {{ book.status }}</span>
  </div>
</template>

<style scoped>
.book {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 1px solid #333;
  border-radius: .5rem;
  cursor: pointer;
}

.book__status {
  font-weight: 700;
}
</style>
