// Shape of a single book object matching books.json
export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  year: number;
  copiesAvailable: number;
  description: string;
}
