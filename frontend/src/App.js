import React from "react";
import TaskList from "./components/TaskList";
import "./components/AddTask.css";

function App() {
  return (
    <div className="container">

      <h1 className="title">Task Management System</h1>

      <TaskList />

    </div>
  );
}

export default App;