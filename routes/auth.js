const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

let users = [
  { username: "admin", password: "123456" },
]; // basic in-memory data

const secretKey = "mysecretkey";

// ✅ Task 6: Register new user
router.post("/register", (req, res) => {
  const { username, password } = req.body;
  const existing = users.find((u) => u.username === username);
  if (existing) return res.status(400).json({ message: "User already exists" });
  users.push({ username, password });
  res.json({ message: "User registered successfully" });
});

// ✅ Task 7: Login existing user
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign({ username }, secretKey, { expiresIn: "1h" });
  res.json({ message: "Login successful", token });
});

module.exports = router;
