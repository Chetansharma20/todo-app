import React, { useState, useEffect } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import { getTodos, saveTodos } from "../utils/localStorage";

const TodoPage = () => {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    setTodos(getTodos());
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (todo) => setTodos([...todos, todo]);

  const isValidStatusTransition = (current, next) => {
    const allowed = {
      Pending: ["Pending", "In-Progress"],
      "In-Progress": ["In-Progress", "Completed"],
      Completed: ["Completed"],
    };
    return allowed[current]?.includes(next);
  };

  const editTodo = (updatedTodo) => {
    const existingTodo = todos.find((t) => t.id === updatedTodo.id);

    if (!existingTodo) {
      alert("Todo not found!");
      return;
    }

    if (!isValidStatusTransition(existingTodo.status, updatedTodo.status)) {
      alert(`Invalid status change! You cannot move from "${existingTodo.status}" to "${updatedTodo.status}".`);
      setEditingTodo(null);
      return ;
    }

    setTodos(todos.map((t) => (t.id === updatedTodo.id ? updatedTodo : t)));
    setEditingTodo(null);
  };

  const deleteTodo = (id) => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setTodos(todos.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="todo-page">
      <h1>Todo Application</h1>
      <TodoForm addTodo={addTodo} editTodo={editTodo} editingTodo={editingTodo} />
      <TodoList todos={todos} onEdit={setEditingTodo} onDelete={deleteTodo} />
    </div>
  );
};

export default TodoPage;
