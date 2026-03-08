export function validateEmpty(text, note) {
  //Makes sure task is not empty
  if (!text.trim()) {
    alert(note + " cannot be empty");
    return true;
  }

  return false;
}


//Checks if the array/tasks has titles like the provided title
export function validateDuplicatesByTitle(tasks, title) {
  if (tasks.some((t) => t.title.toLowerCase() === title.trim().toLowerCase())) {
    alert("A task with this title already exists!");
    return true;
  }

  return false;
}
