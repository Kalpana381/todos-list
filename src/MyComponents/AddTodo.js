import React, { useState } from 'react';

const AddTodo = ({ addTodo }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      alert("Title aur Description required hai!");
      return;
    }
    addTodo(title, desc);
    setTitle("");
    setDesc("");
  }

  return (
    <div className="container my-3">
      <h3>Add a Todo</h3>

      <form onSubmit={submit} className="row g-3">

        <div className="col-12">
          <label className="form-label">Todo Title</label>
          <input 
            type="text" 
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
          />
        </div>

        <div className="col-12">
          <label className="form-label">Todo Description</label>
          <input 
            type="text" 
            className="form-control"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Enter description"
          />
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-success">
            Add Todo
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddTodo;
