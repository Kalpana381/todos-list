import './App.css';
import Header from "./MyComponents/Header"
import Todos from "./MyComponents/Todos"
import Footer from './MyComponents/Footer';
import AddTodo from './MyComponents/AddTodo';

import React, { useState } from 'react';

function App() {

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => e !== todo));
  }

  const addTodo = (title, desc) => {
    let sno = todos.length + 1;
    const newTodo = { sno, title, desc };
    setTodos([...todos, newTodo]);
  };

  const [todos, setTodos] = useState([
    {
      sno: 1,
      title: "Go to the market",
      desc:"You need to go the market to get this job done1"
    },
    {
      sno: 2,
      title: "Go to the mall",
      desc:"You need to go the market to get this job done2"
    },
    {
      sno: 3,
      title: "Go to the ghat",
      desc:"You need to go the market to get this job done3"
    }
  ]);

  return (
    <>
      <Header title="My Todos List" searchBar={false} />
      <AddTodo addTodo={addTodo} />
      <Todos todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;
