
import {
    getTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask
} from "./modules/taskmanager.js";

import {
    renderTasks
} from "./modules/ui.js";

import "./modules/schedule.js";

import { getAnalytics } from "./modules/analytics.js";

import { getFocusStats, initTimer } from "./modules/timer.js";



// Select HTML elements

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskPriority = document.getElementById("taskPriority");

const taskList = document.getElementById("taskList");

const taskSearch = document.getElementById("taskSearch");

const priorityFilter = document.getElementById("priorityFilter");

const statusFilter = document.getElementById("statusFilter");

const tasksCompletedStat = document.getElementById("tasksCompletedStat");

const dailyProductivityStat = document.getElementById("dailyProductivityStat");

const focusTimeStat = document.getElementById("focusTimeStat");

const focusTimeHint = document.getElementById("focusTimeHint");

const welcomeGreeting = document.getElementById("welcomeGreeting");

const todayDate = document.getElementById("todayDate");


// Show a greeting and date for today

function updateWelcome() {

    const now = new Date();

    const hour = now.getHours();

    if (hour < 12) {
        welcomeGreeting.textContent = "GOOD MORNING";
    } else if (hour < 18) {
        welcomeGreeting.textContent = "GOOD AFTERNOON";
    } else {
        welcomeGreeting.textContent = "GOOD EVENING";
    }

    todayDate.textContent = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    }).format(now).toUpperCase();

}


// Update the dashboard analytics

function updateAnalytics() {

    const analytics = getAnalytics();
    const focusStats = getFocusStats();

    tasksCompletedStat.textContent =
        `${analytics.taskStats.completed} / ${analytics.taskStats.total}`;

    dailyProductivityStat.textContent =
        `${analytics.completionRate}%`;

    const hours = Math.floor(focusStats.totalMinutes / 60);
    const minutes = focusStats.totalMinutes % 60;

    focusTimeStat.textContent =
        `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m`;

    focusTimeHint.textContent = focusStats.totalMinutes === 0
        ? "Complete a session to log time"
        : "Time spent focusing";

}


// Render filtered tasks

function displayTasks() {

    let filteredTasks = getTasks();

    const searchValue = taskSearch.value
        .trim()
        .toLowerCase();

    const selectedPriority = priorityFilter.value;

    const selectedStatus = statusFilter.value;


    // Search functionality

    filteredTasks = filteredTasks.filter(function(task) {

        return task.title
            .toLowerCase()
            .includes(searchValue);

    });


    // Priority filter

    if (selectedPriority !== "All") {

        filteredTasks = filteredTasks.filter(function(task) {

            return task.priority === selectedPriority;

        });

    }


    // Status filter

    if (selectedStatus !== "All") {

        filteredTasks = filteredTasks.filter(function(task) {

            return task.status === selectedStatus;

        });

    }


    renderTasks(filteredTasks);

    updateAnalytics();

}


// Add task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    const priority = taskPriority.value;


    if (!title) {

        alert("Please enter a task!");

        return;
    }


    addTask(title, priority);

    taskForm.reset();

    displayTasks();

    taskInput.focus();

});


// Handle task actions using event delegation

taskList.addEventListener("click", function(event) {

    const actionButton = event.target.closest("button[data-action]");

    if (!actionButton) {
        return;
    }

    const taskItem = actionButton.closest(".task-item");

    if (!taskItem) {
        return;
    }

    const id = taskItem.dataset.id;

    const action = actionButton.dataset.action;


    if (action === "delete") {

        deleteTask(id);

        displayTasks();

    }


    if (action === "edit") {

        const task = getTasks().find(function(item) {
            return item.id === id;
        });

        if (!task) {
            return;
        }

        const updatedTitle = prompt(
            "Edit your task:",
            task.title
        );

        if (updatedTitle === null) {
            return;
        }

        const cleanTitle = updatedTitle.trim();

        if (!cleanTitle) {
            alert("Task title cannot be empty.");
            return;
        }

        updateTask(id, {
            title: cleanTitle
        });

        displayTasks();

    }

});


// Handle checkbox completion

taskList.addEventListener("change", function(event) {

    if (!event.target.matches('[data-action="toggle"]')) {
        return;
    }

    const taskItem = event.target.closest(".task-item");

    if (!taskItem) {
        return;
    }

    toggleTask(taskItem.dataset.id);

    displayTasks();

});


// Search and filters

taskSearch.addEventListener("input", displayTasks);

priorityFilter.addEventListener("change", displayTasks);

statusFilter.addEventListener("change", displayTasks);


// Initial rendering

updateWelcome();

displayTasks();

initTimer();

window.addEventListener("focus-session-complete", updateAnalytics);

console.log("ORDI Task Manager is ready! ✨");
