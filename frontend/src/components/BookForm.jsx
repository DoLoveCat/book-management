import { useEffect, useState } from "react";

function BookForm({
  API_URL,
  loadBooks,
  editingBook,
  setEditingBook,
  setMessage,
  setError,
}) {
  const [formData, setFormData] = useState({
    isbn: "",
    title: "",
    author: "",
    genre: "",
    publishedYear: "",
  });

  useEffect(() => {
    if (editingBook) {
      setFormData({
        isbn: editingBook.isbn || "",
        title: editingBook.title || "",
        author: editingBook.author || "",
        genre: editingBook.genre || "",
        publishedYear: editingBook.publishedYear || "",
      });
    }
  }, [editingBook]);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      const bookData = {
        ...formData,
        publishedYear: formData.publishedYear
          ? Number(formData.publishedYear)
          : undefined,
      };

      let response;

      if (editingBook) {
        response = await fetch(`${API_URL}/${editingBook._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookData),
        });
      } else {
        response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookData),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setFormData({
        isbn: "",
        title: "",
        author: "",
        genre: "",
        publishedYear: "",
      });

      setEditingBook(null);
      loadBooks();

      setMessage(editingBook ? "Book updated successfully." : "Book added successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  function cancelEdit() {
    setEditingBook(null);
    setFormData({
      isbn: "",
      title: "",
      author: "",
      genre: "",
      publishedYear: "",
    });
    setMessage("");
    setError("");
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{editingBook ? "Update Book" : "Add Book"}</h2>

      <input
        type="text"
        name="isbn"
        placeholder="ISBN"
        value={formData.isbn}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="author"
        placeholder="Author"
        value={formData.author}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="genre"
        placeholder="Genre"
        value={formData.genre}
        onChange={handleChange}
      />

      <input
        type="number"
        name="publishedYear"
        placeholder="Published Year"
        value={formData.publishedYear}
        onChange={handleChange}
      />

      <button type="submit">
        {editingBook ? "Update Book" : "Add Book"}
      </button>

      {editingBook && (
        <button type="button" className="cancel-btn" onClick={cancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default BookForm;