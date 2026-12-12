import { useBooks } from "./hooks/useBooks";

export default function App() {
  const { books, loading, error } = useBooks();

  if (loading) return <p role="status">Loading books…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <main>
      <h1>Library</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author} ({book.copiesAvailable} copies)
          </li>
        ))}
      </ul>
    </main>
  );
}
