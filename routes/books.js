const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth"); // ✅ Add this line
const fs = require("fs");
const path = require("path");
const booksFile = path.join(__dirname, "../data/books.json");


// Mock data
let books = [
  { isbn: "123", title: "JavaScript Basics", author: "John Doe", reviews: [] },
  { isbn: "456", title: "Node.js in Action", author: "Jane Smith", reviews: [] },
];

// ✅ Task 1: Get all books
router.get("/", (req, res) => res.json(books));

// ✅ Task 2: Get book by ISBN
router.get("/isbn/:isbn", (req, res) => {
  const book = books.find((b) => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// ✅ Task 3: Get all books by author
router.get("/author/:author", (req, res) => {
  const matches = books.filter(
    (b) => b.author.toLowerCase() === req.params.author.toLowerCase()
  );
  res.json(matches);
});

// ✅ Task 4: Get all books by title
router.get("/title/:title", (req, res) => {
  const matches = books.filter((b) =>
    b.title.toLowerCase().includes(req.params.title.toLowerCase())
  );
  res.json(matches);
});

// ✅ Task 5: Get reviews/comments for a book
router.get("/reviews/:isbn", (req, res) => {
  const book = books.find((b) => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book.reviews);
});

// ✅ Task 8: Add or Modify a book review (logged in user only)
router.put("/review/:isbn", auth, (req, res) => {
  const { isbn } = req.params;
  const { comment } = req.body;
  const username = req.user;

  if (!comment) {
    return res.status(400).json({ message: "Review comment is required" });
  }

  const books = JSON.parse(fs.readFileSync(booksFile));
  const book = books.find((b) => b.isbn === isbn);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!book.reviews) book.reviews = [];

  const existingReview = book.reviews.find(r => r.user === username);

  if (existingReview) {
    existingReview.comment = comment; // modify
    message = "Review updated successfully";
  } else {
    book.reviews.push({ user: username, comment }); // add new
    message = "Review added successfully";
  }

  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2));

  res.json({ message, reviews: book.reviews });
});

// ✅ Task 9: Delete review (own review only)
router.delete("/review/:isbn", auth, (req, res) => {
  const { isbn } = req.params;
  const username = req.user;

  const books = JSON.parse(fs.readFileSync(booksFile));
  const book = books.find((b) => b.isbn === isbn);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!book.reviews || book.reviews.length === 0) {
    return res.status(404).json({ message: "No reviews found for this book" });
  }

  // Find the index of the review written by this user
  const reviewIndex = book.reviews.findIndex(r => r.user === username);

  if (reviewIndex === -1) {
    return res.status(403).json({ message: "You can only delete your own review" });
  }

  // Remove that review
  book.reviews.splice(reviewIndex, 1);

  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2));

  res.json({ message: "Your review has been deleted successfully", reviews: book.reviews });
});

module.exports = router;
