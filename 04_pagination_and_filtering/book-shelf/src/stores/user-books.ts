import { ref } from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import { useAuthStore } from './auth';
import type { Book } from './books';

export enum BookStatus {
  PLANNING = 'Планирую прочесть',
  READING = 'Читаю',
  READ = 'Прочитал',
}

export interface UserBook extends Book {
  status?: BookStatus;
}

export const useUserBookListStore = defineStore('user-books', () => {

  const { isAuthorized } = storeToRefs(useAuthStore());
  const userBookList = ref<UserBook[]>([]);

  const hasInUserBooks = (book: UserBook) => {
    return userBookList.value.some(userBook => userBook.id === book.id);
  }

  const addInUserBooks = (book: UserBook) => {
    if (isAuthorized.value) {
      if (hasInUserBooks(book)) {
        return;
      }
      userBookList.value.push({ ...book, status: BookStatus.PLANNING })
    }
  }

  const removeFromUserBooks = (book: UserBook) => {
    if (isAuthorized.value) {
      userBookList.value = userBookList.value
        .filter((el: UserBook) => el.id !== book.id)
    }
  }

  return {
    userBookList,
    addInUserBooks,
    removeFromUserBooks
  }
})
