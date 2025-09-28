// Shared book data for the library site. Each book has: id, title, author, status ('available'|'not-available')
const BOOKS = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee", status: "available", cover: null },
  { id: 2, title: "1984", author: "George Orwell", status: "not-available", cover: null },
  { id: 3, title: "Pride and Prejudice", author: "Jane Austen", status: "available", cover: null },
  { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald", status: "not-available", cover: null },
  { id: 5, title: "Moby-Dick", author: "Herman Melville", status: "available", cover: null },
  { id: 6, title: "War and Peace", author: "Leo Tolstoy", status: "not-available", cover: null },
  { id: 7, title: "The Catcher in the Rye", author: "J.D. Salinger", status: "available", cover: null },
  { id: 8, title: "The Hobbit", author: "J.R.R. Tolkien", status: "available", cover: null },
  { id: 9, title: "Brave New World", author: "Aldous Huxley", status: "not-available", cover: null },
  { id: 10, title: "Jane Eyre", author: "Charlotte Bront\u00eb", status: "available", cover: null },
  { id: 11, title: "The Lord of the Rings", author: "J.R.R. Tolkien", status: "not-available", cover: null },
  { id: 12, title: "Crime and Punishment", author: "Fyodor Dostoevsky", status: "available", cover: null },
  { id: 13, title: "The Odyssey", author: "Homer", status: "not-available", cover: null },
  { id: 14, title: "Wuthering Heights", author: "Emily Bront\u00eb", status: "available", cover: null },
  { id: 15, title: "The Divine Comedy", author: "Dante Alighieri", status: "not-available", cover: null },
  { id: 16, title: "Hamlet", author: "William Shakespeare", status: "available", cover: null },
  { id: 17, title: "The Alchemist", author: "Paulo Coelho", status: "available", cover: null },
  { id: 18, title: "The Kite Runner", author: "Khaled Hosseini", status: "not-available", cover: null },
  { id: 19, title: "The Chronicles of Narnia", author: "C.S. Lewis", status: "available", cover: null },
  { id: 20, title: "Anna Karenina", author: "Leo Tolstoy", status: "available", cover: null }
];

const BOOKS_KEY = 'library_books_v1';

function loadBooks() {
  try {
    const stored = localStorage.getItem(BOOKS_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.warn('Failed to parse stored books', e);
  }
    return BOOKS.map(b => ({ ...b }));
}

function saveBooks(list) {
  localStorage.setItem(BOOKS_KEY, JSON.stringify(list));
}
