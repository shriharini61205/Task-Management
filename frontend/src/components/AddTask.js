import React, { useState } from "react";

function AddTask({ refreshTasks }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending"); // new state for status

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await fetch("http://localhost:8000/addTask.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, status }),
      });
      setTitle("");
      setStatus("pending");
      refreshTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div className="add-task-container" style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
      <input
        className="task-input"
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
      >
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <button
        className="add-btn"
        onClick={addTask}
        style={{ padding: "8px 16px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
      >
        Add Task
      </button>
    </div>
  );
}

export default AddTask;