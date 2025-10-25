const express = require("express");
const app = express();
const bookRoutes = require("./routes/books");
const authRoutes = require("./routes/auth");

app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/auth", authRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("📚 Bookstore API is running...");
});

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
