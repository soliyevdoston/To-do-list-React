import { useState, useEffect } from "react";
import "./Todo.module.css";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({ title: "", description: "" });
  const [deleteIndex, setDeleteIndex] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const Submit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newTodo = Object.fromEntries(formData.entries());

    if (!newTodo.title?.trim() || !newTodo.description?.trim()) return;

    setTodos((prev) => [...prev, newTodo]);
    e.target.reset();
  };

  const Edit = (index) => {
    setEditIndex(index);
    setEditData(todos[index]);
  };

  const EditSave = () => {
    const updated = [...todos];
    updated[editIndex] = editData;
    setTodos(updated);
    setEditIndex(null);
  };

  const Delete = (index) => {
    setDeleteIndex(index);
  };

  const DeleteConfirm = () => {
    setTodos((prev) => prev.filter((_, i) => i !== deleteIndex));
    setDeleteIndex(null);
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">To-Do List</h2>

      <form onSubmit={Submit} className="todo-form">
        <input type="text" name="title" placeholder="Sarlavha" />
        <input type="text" name="description" placeholder="Tavsif" />
        <button type="submit">Qo‘shish</button>
      </form>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            <div>
              <strong>{todo.title}</strong> — {todo.description}
            </div>
            <div className="todo-btns">
              <button onClick={() => Edit(index)}>✏️</button>
              <button onClick={() => Delete(index)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      {editIndex !== null && (
        <div className="modal">
          <div className="modal-content">
            <h3>Tahrirlash</h3>
            <input
              type="text"
              value={editData.title}
              onChange={(e) =>
                setEditData({ ...editData, title: e.target.value })
              }
            />
            <input
              type="text"
              value={editData.description}
              onChange={(e) =>
                setEditData({ ...editData, description: e.target.value })
              }
            />
            <button onClick={EditSave}>Saqlash</button>
            <button onClick={() => setEditIndex(null)}>Bekor</button>
          </div>
        </div>
      )}

      {deleteIndex !== null && (
        <div className="modal">
          <div className="modal-content">
            <p>Haqiqatan ham o‘chirmoqchimisiz?</p>
            <button onClick={DeleteConfirm}>Ha</button>
            <button onClick={() => setDeleteIndex(null)}>Yo‘q</button>
          </div>
        </div>
      )}
    </div>
  );
}
