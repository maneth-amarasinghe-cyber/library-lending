import { useState, useEffect } from "react";
import type { Book } from "../types/Book";
import { bookService } from "../services/bookService";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Flag to prevent state updates if the component unmounts
    let active = true;

    bookService
      .list()
      .then((data) => {
        if (active) setBooks(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load books.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    // Cleanup when the component unmounts
    return () => {
      active = false;
    };
  }, []);

  return { books, loading, error };
}
