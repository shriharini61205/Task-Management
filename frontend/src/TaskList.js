import React, { useEffect, useState } from "react";

function TaskList(){

    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        const response = await fetch("http://localhost:8000/getTasks.php");
        const data = await response.json();
        setTasks(data);
    };

    useEffect(()=>{
        fetchTasks();
    },[]);

    return(
        <div>
            <h2>Task List</h2>

            {tasks.map(task => (
                <div key={task.id}>
                    {task.title} - {task.status}
                </div>
            ))}
        </div>
    );
}

export default TaskList;