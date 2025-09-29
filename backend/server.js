const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi ke database MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // default user XAMPP
  password: "", // default XAMPP tanpa password
  database: "app"
});

// API: ambil semua todo
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// API: tambah todo
app.post("/todos", (req, res) => {
  const { title } = req.body;
  db.query("INSERT INTO todos (title) VALUES (?)", [title], (err, result) => {
    if (err) throw err;
    res.json({ message: "Todo ditambahkan!" });
  });
});

app.listen(5000, () => {
  console.log("Server berjalan di http://localhost:5000");
});
