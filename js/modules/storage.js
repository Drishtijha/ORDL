
const STORAGE_KEY = "ordi_tasks";

// Get saved tasks
export function getSavedTasks() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        return [];
    }

    try {
        const tasks = JSON.parse(savedData);

        return Array.isArray(tasks) ? tasks : [];

    } catch (error) {

        console.error("Unable to read saved tasks:", error);

        return [];
    }
}


// Save tasks
export function saveTasks(tasks) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );

}
