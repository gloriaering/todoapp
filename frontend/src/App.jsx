import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // 🔹 ambil data todos dari backend saat pertama kali load
  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error("Error ambil data:", err));
  }, []);

  // 🔹 tambah todo ke backend
  const addTodo = () => {
    if (input.trim() === "") return;

    fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: input }),
    })
      .then((res) => res.json())
      .then(() => {
        // setelah berhasil, ambil ulang data dari backend
        return fetch("http://localhost:5000/todos");
      })
      .then((res) => res.json())
      .then((data) => setTodos(data));

    setInput("");
  };

  return (
    <div className="background">
      <div className="overlay">
        <div className="app-container">
          <h1 className="title">⛰️ Todo List Gunung ⛰️</h1>

          <div className="input-section">
            <input
              type="text"
              placeholder="Tulis kegiatanmu..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
            />
            <button onClick={addTodo}>Tambah</button>
          </div>

          <ul className="todo-list">
            {todos.length === 0 ? (
              <p className="empty">Belum ada kegiatan 🎉</p>
            ) : (
              todos.map((todo) => (
                <li key={todo.id}>
                  <span>{todo.title}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
