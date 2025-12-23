import { fetchTasks } from "./api.js";
import { Task, TaskManager } from "./taskManager.js";

const loadBtn = document.getElementById("loadTasksBtn");
const statusMessageEl = document.getElementById("statusMessage");
const taskListEl = document.getElementById("taskList");

const manager = new TaskManager();

function setStatus(message) {
  statusMessageEl.textContent = message;
}

function clearTasksUI() {
  while (taskListEl.firstChild) {
    taskListEl.removeChild(taskListEl.firstChild);
  }
}

function renderTasks(tasks) {
  clearTasksUI();

  tasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    if (task.completed) taskDiv.classList.add("completed");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("actions");

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      manager.toggleTask(task.id);
      renderTasks(manager.tasks);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      manager.removeTask(task.id);
      renderTasks(manager.tasks);
    });

    actionsDiv.appendChild(toggleBtn);
    actionsDiv.appendChild(deleteBtn);

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(actionsDiv);

    taskListEl.appendChild(taskDiv);
  });
}

loadBtn.addEventListener("click", async () => {
  setStatus("Loading tasks...");

  try {
    const rawData = await fetchTasks();

    const json = JSON.stringify(rawData);
    const parsed = JSON.parse(json);

    const taskInstances = parsed.map((t) => new Task(t.id, t.title, t.completed));

    manager.setTasks(taskInstances);
    renderTasks(manager.tasks);

    setStatus("");
  } catch (err) {
    setStatus("Error loading tasks.");
  }
});
