import React from "react";

function TaskItem({ task, deleteTask, toggleComplete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <span onClick={() => toggleComplete(task._id)}>
        {task.title} - {task.priority}
      </span>
      <button onClick={() => deleteTask(task._id)}>Delete</button>
    </li>
  );
}

export default TaskItem;
