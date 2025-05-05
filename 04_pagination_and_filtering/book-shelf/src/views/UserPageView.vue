<script setup lang="ts">
import { useUserBookListStore } from '@/stores/user-books'
import { storeToRefs } from 'pinia';
import { useBooksStore } from '../stores/books';
import { useAuthStore } from '../stores/auth';
import UserBookList from '../components/UserBookList.vue';
import AuthButton from '../components/AuthButton.vue';
import BookList from '../components/BookList.vue';
import SearchForm from '../components/SearchForm.vue';
import { useBookSearch } from '@/composables/useBookSearch';

const booksStore = useBooksStore();
const { books } = storeToRefs(booksStore);

const userBookListStore = useUserBookListStore();
const { userBookList } = storeToRefs(userBookListStore);

const authStore = useAuthStore();

const { searchQuery, filteredBooks, updateSearchQuery } = useBookSearch(books);
const { searchQuery: searchQueryForUser, filteredBooks: filteredUserBooks, updateSearchQuery: updateSearchQueryForUser } = useBookSearch(userBookList);

</script>


<template>
  <AuthButton />
  <SearchForm v-if="filteredUserBooks.length > 0" @update:query="updateSearchQueryForUser" placeholder="Поиск по выбранным книгам..." />
  <UserBookList v-if="authStore.isAuthorized" :userBooks="filteredUserBooks" />
  <p v-else>Войдите в аккаунт, чтобы добавить книги на полку</p>
  <SearchForm @update:query="updateSearchQuery" placeholder="Поиск по книгам..." />
  <BookList :books="filteredBooks" />
</template>

<style scoped></style>
