function getTaskPriority(status) {
  if (status === "todo") {
    return "low";
  }

  if (status === "in-progress") {
    return "high";
  }

  if (status === "done") {
    return "none";
  }

  return "invalid";
}

function validateTask(title, status) {
  if (typeof title !== "string" || title.trim() === "") {
    return { valid: false, message: "Task title cannot be empty." };
  }

  if (getTaskPriority(status) === "invalid") {
    return { valid: false, message: "Invalid task status." };
  }

  return { valid: true, message: "Task is valid." };
}

function formatTask(title, status) {
  const validation = validateTask(title, status);

  if (!validation.valid) {
    return validation.message;
  }

  const priority = getTaskPriority(status);
  return `${title.trim()} - status: ${status}, priority: ${priority}`;
}

function runGuidedExamples() {
  console.log("Strict equality: 5 === '5' is", 5 === "5");

  console.log("Status priorities:");
  for (let index = 0; index < 3; index += 1) {
    const statuses = ["todo", "in-progress", "done"];
    console.log(statuses[index], "->", getTaskPriority(statuses[index]));
  }

  console.log("Empty title:", validateTask("", "todo"));
  console.log("Invalid status:", validateTask("Review code", "paused"));

  console.log("return gives us a value:");
  console.log(formatTask("Review code", "in-progress"));
  console.log("console.log only displays a value.");

  console.log("Primitive data types:");

  const studentName = "Prabhat";
  const age = 22;
  const isLearning = true;
  const emptyValue = null;
  let unknownValue;

  console.log(typeof studentName);
  console.log(typeof age);
  console.log(typeof isLearning);
  console.log(typeof unknownValue);

  console.log("Understanding const and objects:");

  const task = {
      title: "Learn JavaScript",
      status: "todo"
  };

  task.status = "done";

  console.log(task);

}

const taskForm = document.querySelector("#task-form");
const taskTitle = document.querySelector("#task-title");
const taskStatus = document.querySelector("#task-status");
const result = document.querySelector("#result");
const runExamplesButton = document.querySelector("#run-examples");

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const validation = validateTask(taskTitle.value, taskStatus.value);
  result.textContent = validation.valid
    ? formatTask(taskTitle.value, taskStatus.value)
    : validation.message;
  result.className = validation.valid ? "" : "error";
});

runExamplesButton.addEventListener("click", runGuidedExamples);

runGuidedExamples();
