import { useState, useEffect } from "react";
import type { Book } from "../types/Book";
import { bookService } from "../services/bookService";

export function useBook(id: number) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    bookService
      .get(id)
      .then((data) => {
        if (active) setBook(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load book.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return { book, loading, error };
}
