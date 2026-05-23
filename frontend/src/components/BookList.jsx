function BookList({
  books,
  API_URL,
  loadBooks,
  setEditingBook,
  setMessage,
  setError,
}) {
  async function deleteBook(id) {
    setMessage("");
    setError("");

    const confirmDelete = window.confirm("Are you sure you want to delete this book?");

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete book.");
      }

      loadBooks();
      setMessage("Book deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="book-list">
      <h2>Book List</h2>

      {books.length === 0 ? (
        <p>No books yet. Add a book using the form above.</p>
      ) : (
        books.map((book) => (
          <div key={book._id} className="book-card">
            <h3>{book.title}</h3>

            <p>
              <strong>Author:</strong> {book.author}
            </p>

            <p>
              <strong>ISBN:</strong> {book.isbn}
            </p>

            {book.genre && (
              <p>
                <strong>Genre:</strong> {book.genre}
              </p>
            )}

            {book.publishedYear && (
              <p>
                <strong>Published Year:</strong> {book.publishedYear}
              </p>
            )}

            <button onClick={() => setEditingBook(book)}>Edit</button>

            <button className="delete-btn" onClick={() => deleteBook(book._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BookList;