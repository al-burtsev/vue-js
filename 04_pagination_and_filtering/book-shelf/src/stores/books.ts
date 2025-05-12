import { ref } from 'vue';
import { defineStore } from 'pinia';

export interface Book {
  id: number,
  Year: string,
  Title: string,
  Publisher: string,
  ISBN: string,
  Pages: string,
}

export const useBooksStore = defineStore('book', () => {
  const books = ref<Book[]>([]);

  async function loadBooks() {
    const res = await fetch('https://stephen-king-api.onrender.com/api/books');
    const data = await res.json();

    books.value = data.data;
  }

  return { books, loadBooks }
})
