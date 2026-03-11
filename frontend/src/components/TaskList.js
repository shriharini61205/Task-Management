import React, { useEffect, useState } from "react";
import AddTask from "./AddTask";

function TaskList(){

  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const response = await fetch("http://localhost:8000/getTasks.php");
    const data = await response.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
  <div style={{textAlign:"center"}}>

    <AddTask refreshTasks={fetchTasks} />

    <h2>Task List</h2>

    <table 
      border="1" 
      style={{
        margin:"auto",
        marginTop:"20px",
        borderCollapse:"collapse",
        width:"60%"
      }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map(task => (
          <tr key={task.id}>
            <td>{task.id}</td>
            <td>{task.title}</td>
            <td>{task.status}</td>
          </tr>
        ))}
      </tbody>

    </table>

  </div>
);
}

export default TaskList;