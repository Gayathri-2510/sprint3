class TaskManager {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  }

  save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  add(task) {
    this.tasks.push(task);
    this.save();
  }

  delete(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.save();
  }

  update(updatedTask) {
    const index = this.tasks.findIndex(task => task.id === updatedTask.id);
    this.tasks[index] = updatedTask;
    this.save();
  }

  assignTo(id, person) {
    const task = this.tasks.find(task => task.id === id);
    task.assignedTo = person;
    this.save();
  }
}
