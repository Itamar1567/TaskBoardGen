import { useState } from "react";
import Column from "./Column";
import TaskForm from "../components/TaskForm";
import "../styles/Board.css";

export default function Board() {
  const possibleStatuses = ["to do", "doing", "done"];

  //Hold the prev int id
  const [currId, setCurrId] = useState(3);
  //Generate id is used to create a unqiue id for each new entry
  const [tasks, setTasks] = useState([
    { id: 0, title: "task_1", status: "to do", priority: "Low" },
    { id: 1, title: "task_2", status: "doing", priority: "Med" },
    { id: 2, title: "task_3", status: "done", priority: "High" },
  ]);

  //Append a new task to the tasks array
  const addTask = ({ title, status, priority }) => {
    const newTask = { id: currId, title, status, priority };
    //Add one to id so ids always increase when adding i.e unique ids always
    setCurrId(currId + 1);
    setTasks((prev) => [...prev, newTask]);
  };

  //Remove a task from the tasks array by id
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const moveTask = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)),
    );
  };

  return (
    <div className="board">
      <h1>Frontend Rescue Ops</h1>
      <TaskForm onAdd={addTask} tasks={tasks} />

      <div className="columns-container">
        {possibleStatuses.map((status) => (
          <Column
            key={status}
            name={status.toUpperCase()}
            tasks={tasks.filter((t) => t.status === status)}
            onDelete={deleteTask}
            onMove={moveTask}
          />
        ))}
      </div>
    </div>
  );
}
