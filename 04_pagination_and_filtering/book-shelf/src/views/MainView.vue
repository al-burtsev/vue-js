<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useBooksStore } from '../stores/books';
import AuthButton from '../components/AuthButton.vue';
import SearchForm from '../components/SearchForm.vue';
import BookList from '../components/BookList.vue';
import { useBookSearch } from '@/composables/useBookSearch';

const booksStore = useBooksStore();
const { books } = storeToRefs(booksStore);
const { searchQuery, filteredBooks, updateSearchQuery } = useBookSearch(books);

</script>


<template>
  <AuthButton />
  <SearchForm @update:query="updateSearchQuery" placeholder="Поиск по книгам..." />
  <BookList :books="filteredBooks" />
</template>

<style scoped>
</style>
