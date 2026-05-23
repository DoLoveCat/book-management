import { useEffect, useState } from "react";
import "./App.css";

import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

function App() {
  const API_URL = "http://localhost:5000/api/books";

  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadBooks() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load books.");
      }

      setBooks(data);
      setError("");
    } catch (err) {
      setError("Could not load books. Make sure the backend is running on port 5000.");
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="container">
      <h1>Book Management App</h1>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <BookForm
        API_URL={API_URL}
        loadBooks={loadBooks}
        editingBook={editingBook}
        setEditingBook={setEditingBook}
        setMessage={setMessage}
        setError={setError}
      />

      <BookList
        books={books}
        API_URL={API_URL}
        loadBooks={loadBooks}
        setEditingBook={setEditingBook}
        setMessage={setMessage}
        setError={setError}
      />
    </div>
  );
}

export default App;