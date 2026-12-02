import { getTasks } from "./taskmanager.js";

// Get total , completed , and pending tasks

export function getTaskStats() {
    const tasks = getTasks();

    const total = tasks.length;

    const completed = tasks.filter(function(task){
        return task.status === 'Completed';
    });

    const pending = tasks.filter(function(task){
        return task.status === 'Pending';
    });

    return ({
        total: total,
        completed: completed.length,
        pending: pending.length,
    })
}

// Calculate task completion percentage

export function getCompletionPercentage() {
     const stats = getTaskStats();

        if(stats.total === 0){
            return 0;
         }

        return Math.round((stats.completed / stats.total) * 100);

}

// Get task count by priority

export function getPriorityStats() {
  
      const tasks = getTasks();

        const high = tasks.filter(function(task){
            return task.priority === 'High';
        });

        const medium = tasks.filter(function(task){
            return task.priority === 'Medium';
        });

        const low = tasks.filter(function(task){
            return task.priority === 'Low';
        });

        return {
            high: high.length,
            medium: medium.length,
            low: low.length
        };

}

// Get task count by status

export function getTodayTasks(){
      const tasks = getTasks();

        const today = new Date().toDateString();

        return tasks.filter(function(task){
            const taskDate = new Date(task.createdAt).toDateString();
            return taskDate === today;
        })
}


// Get complete analytics data
export function getAnalytics() {

    return {
        taskStats: getTaskStats(),
        completionRate: getCompletionPercentage(),
        priorityStats: getPriorityStats(),
        todayTasks: getTodayTasks().length
    };

}