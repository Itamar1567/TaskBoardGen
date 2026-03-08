import { useState } from "react";
import "../styles/TaskForm.css";
import { validateDuplicatesByTitle, validateEmpty } from "../utils/validate";

export default function TaskForm({ onAdd, tasks }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("to do");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = (e) => {

     e.preventDefault();

     //Dont allow more than 20 tasks
    if (tasks.length >= 20) {
      alert("Cannot add more than 20 tasks!");
      return;
    }

    //Check that the input is not empty
    if(validateEmpty(title, "Title")){
        return;
    } 

    // Check for duplicates, the given array must contain an object with a title attribute
    if(validateDuplicatesByTitle(tasks, title)){
      return;
    }

    //Add the new task to the tasks array
    onAdd({ title: title.trim(), status, priority });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" name={`form-main`}>
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        name={`input-main`}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)} name={`select-1`}>
        <option value="to do">To Do</option>
        <option value="doing">Doing</option>
        <option value="done">Done</option>
      </select>
      <select value={priority} onChange={(e) => setPriority(e.target.value)} name={`select-2`}>
        <option value="Low">Low</option>
        <option value="Med">Med</option>
        <option value="High">High</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}
