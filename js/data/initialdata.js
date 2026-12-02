
export const INITIAL_TASKS = [

    {
        id: "ordi-task-1",
        title: "Complete JavaScript Practice",
        priority: "High",
        status: "Pending",
        createdAt: new Date().toISOString()
    },

    {
        id: "ordi-task-2",
        title: "Read Research Paper",
        priority: "Medium",
        status: "Pending",
        createdAt: new Date().toISOString()
    },

    {
        id: "ordi-task-3",
        title: "Complete College Assignment",
        priority: "High",
        status: "Completed",
        createdAt: new Date().toISOString()
    },

    {
        id: "ordi-task-4",
        title: "Practice DSA Questions",
        priority: "Medium",
        status: "Pending",
        createdAt: new Date().toISOString()
    },

    {
        id: "ordi-task-5",
        title: "Read a Book",
        priority: "Low",
        status: "Completed",
        createdAt: new Date().toISOString()
    }

];


// Default application settings
export const INITIAL_SETTINGS = {

    theme: "light",

    focusDuration: 25,

    shortBreakDuration: 5,

    longBreakDuration: 15

};
