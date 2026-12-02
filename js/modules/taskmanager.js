import {getSavedTasks , saveTasks} from './storage.js';

// Load existing tasks from local storage
let tasks = getSavedTasks();

// Get all tasks
export function getTasks() {
    return tasks;
}

// Add a new task
export function addTask(title , Priority) {

    const newTask = {
        id : crypto.randomUUID(),
        title : title ,
        priority : Priority,
        status: "Pending",
        createdAt : new Date().toISOString(),
    }
    
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
    
}

    // Update a task
export function updateTask(id, updatedData) {

    const task = tasks.find(function(item) {
        return item.id === id;
    });

    if (!task) {
        return false;
    }

    Object.assign(task, updatedData);

    saveTasks(tasks);

    return true;
}


// Delete a task 
export function deleteTask(id){
    tasks = tasks.filter(function(item) {
        return item.id !== id;
    });
    saveTasks(tasks);
}

// Toggle task completion
export function toggleTask(id) {
     const task = tasks.find(function(item){
        return item.id === id;
     });

     if(!task) {
        return false;
     }

    task.status = task.status === "Completed" ? "Pending" : "Completed";
    saveTasks(tasks);
    return true;
}
