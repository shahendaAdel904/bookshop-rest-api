// clientMethods.js
const axios = require("axios");

// ✅ Define base URL for your backend API
const baseURL = "http://localhost:3000/api/books";


// ----------------------------------------------------------------
// ✅ Task 10: Get all books – Using async callback function
// ----------------------------------------------------------------
// Task 10: Get all books using async callback function
async function getAllBooks() {
  try {
    const response = await axios.get(`${baseURL}/`);
    console.log("📚 All Books:");
    console.log(response.data);
  } catch (error) {
    console.error("❌ Error fetching books:", error.message);
  }
}

// Call function
getAllBooks();


// ----------------------------------------------------------------
// ✅ Task 11: Search by ISBN – Using Promises
// ----------------------------------------------------------------
// Task 11: Search book by ISBN using Promises
function getBookByISBN(isbn) {
  axios
    .get(`${baseURL}/isbn/${isbn}`)
    .then((response) => {
      console.log(`📖 Book with ISBN ${isbn}:`);
      console.log(response.data);
    })
    .catch((error) => {
      console.error("❌ Error fetching book by ISBN:", error.message);
    });
}

// Example call
getBookByISBN("12345");


// ----------------------------------------------------------------
// ✅ Task 12: Search by Author – Using async/await
// ----------------------------------------------------------------
// Task 12: Search by Author
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${baseURL}/author/${author}`);
    console.log(`🧑‍💻 Books by ${author}:`);
    console.log(response.data);
  } catch (error) {
    console.error("❌ Error fetching books by author:", error.message);
  }
}

// Example call
getBooksByAuthor("John Smith");


// ----------------------------------------------------------------
// ✅ Task 13: Search by Title – Using async/await
// ----------------------------------------------------------------
// Task 13: Search by Title (using async/await)
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${baseURL}/title/${title}`);
    console.log(`📘 Books with title "${title}":`);
    console.log(response.data);
  } catch (error) {
    console.error("❌ Error fetching books by title:", error.message);
  }
}

// Example call
getBooksByTitle("JavaScript Basics");


// ----------------------------------------------------------------
// Run all methods for demo
// ----------------------------------------------------------------
(async function runTests() {
  console.log("===== TASK 10 =====");
  await getAllBooks();

  console.log("\n===== TASK 11 =====");
  getBookByISBN("123");

  console.log("\n===== TASK 12 =====");
  await getBooksByAuthor("John Doe");

  console.log("\n===== TASK 13 =====");
  await getBooksByTitle("JavaScript");
})();
