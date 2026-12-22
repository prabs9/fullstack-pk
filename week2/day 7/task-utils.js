// Array methods:
// map returns a new array.
// filter returns a new array containing only matching items.
// find returns the first matching item.
// reduce combines all items into one result.
export function getTaskTitles(tasks) {
  return tasks.map((task) => task.title);
}

export function getTasksByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status);
}

export function findTaskById(tasks, id) {
  return tasks.find((task) => task.id === id);
}

export function getTotalHours(tasks) {
  return tasks.reduce((total, task) => total + task.hours, 0);
}


export function sortTasksByHours(tasks) {
  return [...tasks].sort((first, second) => second.hours - first.hours);
}


export function updateTaskStatus(tasks, id, status) {
  return tasks.map((task) =>
    task.id === id ? { ...task, status } : task
  );
}
