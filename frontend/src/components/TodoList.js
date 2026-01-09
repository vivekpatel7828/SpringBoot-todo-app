import "./TodoList.css";
import React, { useState, useEffect } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "../services/TodoService";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // ✅ EDIT STATES (YOU MISSED THESE)
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const username = "vivek";

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await getTodos(username);
    setTodos(response.data);
  };

  const addTodo = async () => {
    if (!title) return;
    const newTodo = { title, description: title, completed: false };
    await createTodo(username, newTodo);
    setTitle("");
    fetchTodos();
  };

  const deleteTodoItem = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  const toggleCompleted = async (todo) => {
    await updateTodo(todo.id, { ...todo, completed: !todo.completed });
    fetchTodos();
  };

  // ✅ START EDIT
  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
  };

  // ✅ SAVE EDIT
  const saveEdit = async (todo) => {
    await updateTodo(todo.id, {
      ...todo,
      title: editTitle,
      description: editTitle,
    });
    setEditId(null);
    setEditTitle("");
    fetchTodos();
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <input
        className="todo-input"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
      />
      <button className="add-btn" onClick={addTodo}>Add</button>

      <ul>
  {todos.map((todo, index) => (
    <li key={todo.id} className="todo-item">
      {editId === todo.id ? (
        <>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <button onClick={() => saveEdit(todo)}>Save</button>
        </>
      ) : (
        <>
          <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
            {index + 1}. {todo.title}
          </span>

          <div className="todo-buttons">
            <button onClick={() => toggleCompleted(todo)}>
              {todo.completed ? "Undo" : "Done"}
            </button>
            <button onClick={() => startEdit(todo)}>Edit</button>
            <button onClick={() => deleteTodoItem(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  ))}
</ul>

    </div>
  );
};

export default TodoList;
