const taskManager = new TaskManager();
const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const saveButton = document.getElementById("saveButton");

function renderTasks() {
  taskList.innerHTML = "";

  taskManager.tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
      <strong>${task.name}</strong> - ${task.status}
      <button class="btn btn-sm btn-warning float-end ms-2" onclick="editTask(${task.id})">Edit</button>
      <button class="btn btn-sm btn-danger float-end" onclick="deleteTask(${task.id})">Delete</button>
    `;
    taskList.appendChild(li);
  });
}

function validateForm(name, assignedTo, dueDate, status) {
  if (!name || !assignedTo || !dueDate || !status) {
    alert("All fields are required");
    return false;
  }
  return true;
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const id = document.getElementById("taskId").value;
  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;
  const assignedTo = document.getElementById("assignedTo").value;
  const dueDate = document.getElementById("dueDate").value;
  const status = document.getElementById("status").value;

  if (!validateForm(name, assignedTo, dueDate, status)) return;

  if (id) {
    taskManager.update(new Task(Number(id), name, description, assignedTo, dueDate, status));
    saveButton.textContent = "Save";
  } else {
    taskManager.add(new Task(Date.now(), name, description, assignedTo, dueDate, status));
  }

  form.reset();
  document.getElementById("taskId").value = "";
  renderTasks();
});

function editTask(id) {
  const task = taskManager.tasks.find(task => task.id === id);

  document.getElementById("taskId").value = task.id;
  document.getElementById("name").value = task.name;
  document.getElementById("description").value = task.description;
  document.getElementById("assignedTo").value = task.assignedTo;
  document.getElementById("dueDate").value = task.dueDate;
  document.getElementById("status").value = task.status;

  saveButton.textContent = "Update";
}

function deleteTask(id) {
  taskManager.delete(id);
  renderTasks();
}

renderTasks();
