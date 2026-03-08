import "../styles/Column.css";
import Task from "./task";

function Column({ name, tasks, onDelete, onMove }) {
  return (
    <div className="col">
      <h3>{name}</h3>
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onDelete={onDelete}
          onMove={onMove}
        />
      ))}
    </div>
  );
}

export default Column;
