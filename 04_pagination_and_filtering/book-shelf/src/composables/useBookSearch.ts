import { ref, computed } from 'vue';
import type { Ref } from 'vue';
import type { Book } from '@/stores/books';
import type {UserBook } from '@/stores/user-books';

export function useBookSearch(books: Ref<Book[] | UserBook[]>) {
  const searchQuery = ref('');

  const filteredBooks = computed(() => {
    if (!searchQuery.value) {
      return books.value;
    }
    return books.value.filter(book =>
      book.Title.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  });

  const updateSearchQuery = (query: string) => {
    searchQuery.value = query;
  };

  return {
    searchQuery,
    filteredBooks,
    updateSearchQuery,
  };
}
