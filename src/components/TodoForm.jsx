import React, { useState, useEffect } from "react";

const TodoForm = ({ addTodo, editTodo, editingTodo }) => {
  const [form, setForm] = useState({ title: "", description: "", status: "Pending" });

  useEffect(() => {
    if (editingTodo) setForm(editingTodo);
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      alert("Please fill all fields");
      return;
    }

    if (editingTodo) {
      editTodo(form);
    } else {
      addTodo({ ...form, id: Date.now() });
    }

    setForm({ title: "", description: "", status: "Pending" });
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option >Pending</option>
        <option>In-Progress</option>
          <option>Completed</option>
      </select>
      <button type="submit">{editingTodo ? "Update Todo" : "Add Todo"}</button>
    </form>
  );
};

export default TodoForm;
