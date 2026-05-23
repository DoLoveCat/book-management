const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Failed to load books." });
  }
});

// CREATE a new book
router.post("/", async (req, res) => {
  try {
    const { isbn, title, author, genre, publishedYear } = req.body;

    if (!isbn || !title || !author) {
      return res.status(400).json({
        message: "ISBN, title, and author are required.",
      });
    }

    const existingBook = await Book.findOne({ isbn });

    if (existingBook) {
      return res.status(400).json({
        message: "A book with this ISBN already exists. Please use a different ISBN.",
      });
    }

    const newBook = new Book({
      isbn,
      title,
      author,
      genre,
      publishedYear,
    });

    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({
      message: "Failed to add book.",
    });
  }
});

// UPDATE a book
router.put("/:id", async (req, res) => {
  try {
    const { isbn, title, author, genre, publishedYear } = req.body;

    if (!isbn || !title || !author) {
      return res.status(400).json({
        message: "ISBN, title, and author are required.",
      });
    }

    const duplicateBook = await Book.findOne({
      isbn,
      _id: { $ne: req.params.id },
    });

    if (duplicateBook) {
      return res.status(400).json({
        message: "Another book already uses this ISBN. Please use a different ISBN.",
      });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      {
        isbn,
        title,
        author,
        genre,
        publishedYear,
      },
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({
        message: "Book not found.",
      });
    }

    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({
      message: "Failed to update book.",
    });
  }
});

// DELETE a book
router.delete("/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book not found.",
      });
    }

    res.json({ message: "Book deleted successfully." });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete book.",
    });
  }
});

module.exports = router;