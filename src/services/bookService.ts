import type { Book } from "../types/Book";

// Path to the static JSON file in public/data/
const BOOKS_URL = `${import.meta.env.BASE_URL}data/books.json`;
const DELAY_MS = 500;

// In-memory copy of books.json. Later changes (add, edit, delete, borrow)
// live here and are lost when the page is refreshed.
let cache: Book[] | null = null;

// Helper to simulate network delay
const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

async function load(): Promise<Book[]> {
  if (cache) return cache;
  const response = await fetch(BOOKS_URL);
  if (!response.ok) {
    throw new Error(`Unable to load books (HTTP ${response.status}).`);
  }
  cache = (await response.json()) as Book[];
  return cache;
}

export const bookService = {
  // Fetch all books
  list: async (): Promise<Book[]> => {
    await delay(DELAY_MS);
    return [...(await load())];
  },

  // Find a single book by its ID
  get: async (id: number): Promise<Book> => {
    await delay(DELAY_MS);
    const found = (await load()).find((b) => b.id === id);
    if (!found) {
      throw new Error("Book not found.");
    }
    return { ...found };
  },
};
