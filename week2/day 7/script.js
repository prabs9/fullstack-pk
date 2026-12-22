import {
  findTaskById,
  getTasksByStatus,
  getTaskTitles,
  getTotalHours,
  sortTasksByHours,
  updateTaskStatus
} from "./task-utils.js";

// Each task is a JavaScript object.
// The tasks variable is an array that contains these objects.
let tasks = [
  { id: 1, title: "Learn arrays", status: "done", hours: 2 },
  { id: 2, title: "Practice map", status: "in-progress", hours: 1 },
  { id: 3, title: "Build task dashboard", status: "todo", hours: 3 }
];

const taskForm = document.querySelector("#task-form");
const taskTitle = document.querySelector("#task-title");
const taskStatus = document.querySelector("#task-status");
const taskHours = document.querySelector("#task-hours");
const taskList = document.querySelector("#task-list");
const taskSummary = document.querySelector("#task-summary");
const runExamplesButton = document.querySelector("#run-examples");

function renderTasks() {
  taskList.replaceChildren();

  // forEach is used to display every task in the array.
  tasks.forEach((task) => {
    const item = document.createElement("li");
    const details = document.createElement("span");
    const title = document.createElement("strong");

    item.classList.toggle("done", task.status === "done");

    title.textContent = task.title;
    details.append(title, ` — ${task.status} — ${task.hours}h`);
    item.append(details);

    if (task.status !== "done") {
      const completeButton = document.createElement("button");
      completeButton.type = "button";
      completeButton.dataset.taskId = String(task.id);
      completeButton.dataset.action = "complete";
      completeButton.textContent = "Mark done";
      item.append(completeButton);
    }

    taskList.append(item);
  });

  const completedTasks = getTasksByStatus(tasks, "done");
  const totalHours = getTotalHours(tasks);

  taskSummary.classList.remove("error");
  taskSummary.textContent =
    `${tasks.length} tasks, ` +
    `${completedTasks.length} completed, ` +
    `${totalHours} total hours`;
}

function showSummaryError(message) {
  taskSummary.textContent = message;
  taskSummary.classList.add("error");
}

function runGuidedExamples() {
  // Object properties can be read directly or by destructuring.
  // Object values are compared by identity, not by their property values.
  const titles = getTaskTitles(tasks);
  const doneTasks = getTasksByStatus(tasks, "done");
  const firstTodo = getTasksByStatus(tasks, "todo")[0];
  const foundTask = findTaskById(tasks, 2);
  const totalHours = getTotalHours(tasks);
  const longestFirst = sortTasksByHours(tasks);
  const exampleObject = { title: "Learn arrays", status: "done", hours: 2 };
  const sameValuesObject = { title: "Learn arrays", status: "done", hours: 2 };

  console.log("=== ARRAY AND OBJECT EXAMPLES ===");
  console.log("Original tasks:", tasks);
  console.log("map titles:", titles);
  console.log("filter done:", doneTasks);
  console.log("find todo:", firstTodo);
  console.log("find by id:", foundTask);
  console.log("reduce total hours:", totalHours);
  console.log("sorted copy:", longestFirst);
  console.log("original after sort:", tasks);
  console.log("objects with the same values, but different identity:",
    exampleObject === sameValuesObject);

  if (firstTodo) {
    // A map update creates a new array and a new changed object.
    // It does not change the original tasks array.
    const updatedTasks = updateTaskStatus(tasks, firstTodo.id, "done");
    console.log("immutable update:", updatedTasks);
    console.log("same array?", updatedTasks === tasks);
    console.log("changed object?", updatedTasks[2] !== tasks[2]);
    console.log("unchanged object?", updatedTasks[0] === tasks[0]);
  }

  if (foundTask) {
    // Destructuring extracts values from an object.
    const { title, status } = foundTask;
    console.log("destructuring:", title, status);

    // Spread copies an object's own top-level properties.
    // This is shallow copying, so nested objects and arrays are still shared
    // unless they are copied separately.
    const updatedTask = { ...foundTask, status: "done" };
    console.log("object spread:", updatedTask);
  }

  console.log("Why immutable updates matter in React:");
  console.log("A new array/object reference lets React notice that state changed.");
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskTitle.value.trim();
  const status = taskStatus.value;
  const hours = Number(taskHours.value);

  if (title === "" || !Number.isFinite(hours) || hours < 0) {
    showSummaryError(
      "Enter a title and a valid non-negative hour value."
    );
    return;
  }

  // reduce starts at zero and finds the largest existing id.
  const nextId =
    tasks.reduce((largestId, task) => Math.max(largestId, task.id), 0) + 1;

  // Array spread creates a new array instead of pushing into the old one.
  tasks = [...tasks, { id: nextId, title, status, hours }];
  taskForm.reset();
  renderTasks();
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='complete']");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.taskId);
  tasks = updateTaskStatus(tasks, id, "done");
  renderTasks();
});

runExamplesButton.addEventListener("click", runGuidedExamples);

renderTasks();
runGuidedExamples();