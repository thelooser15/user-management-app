const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Initial users
let users = [
  { id: 1, name: "Pavan", email: "pavan@gmail.com" },
  { id: 2, name: "Jeevan",   email: "jeevan@gmail.com" }
];

// Auto-increment counter
let nextId = 3;

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST add user
app.post("/users", (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: "name & email required" });
  }

  const newUser = { id: nextId++, name, email };
  users.push(newUser);

  res.status(201).json(newUser);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend API running at http://localhost:${PORT}`);
});
