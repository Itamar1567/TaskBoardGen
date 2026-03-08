import "../styles/Task.css";

function Task({ task, onDelete, onMove }) {
  const statuses = ["to do", "doing", "done"];
  return (
    <div className={`task priority-${task.priority.toLowerCase()}`}>
      <p>{task.title}</p>
      <p>Status: {task.status}</p>
      <p>Priority: {task.priority}</p>

      <div className="task-buttons">
        {statuses
          .filter((s) => s !== task.status)
          .map((s) => (
            <button key={s} onClick={() => onMove(task.id, s)}>
              Move to {s}
            </button>
          ))}
        <button
          onClick={() => {
            if (
              window.confirm(`Are you sure you want to delete "${task.title}"?`)
            ) {
              {
                onDelete(task.id);
              }
            }
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;
