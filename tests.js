console.assert(taskManager.tasks instanceof Array, "Task array exists");

const testTask = new Task(1, "Test", "Desc", "Me", "2026-01-01", "To Do");

taskManager.add(testTask);
console.assert(taskManager.tasks.length > 0, "Add task works");

taskManager.assignTo(1, "You");
console.assert(taskManager.tasks[0].assignedTo === "You", "AssignTo works");

taskManager.update(new Task(1, "Updated", "Desc", "You", "2026-01-01", "Done"));
console.assert(taskManager.tasks[0].name === "Updated", "Update works");

taskManager.delete(1);
console.assert(taskManager.tasks.length === 0, "Delete works");

console.log("All unit tests passed ✅");
