import bookData from '../data/books.json';
import { Book } from '../types/Book';

export function useBooks(): Book[] {
  const addedBooks = JSON.parse(localStorage.getItem('bookbuddy-added-books') || '[]');
  return [...bookData, ...addedBooks];
}

export default useBooks;