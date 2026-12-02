
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


export function renderTasks(tasks) {

    const taskList = document.getElementById("taskList");

    const taskCount = document.getElementById("taskCount");

    const completedCount = document.getElementById("completedCount");


    // Update task statistics

    const completed = tasks.filter(function(task) {
        return task.status === "Completed";
    }).length;

    taskCount.textContent = `${tasks.length} tasks`;

    completedCount.textContent = `${completed} completed`;


    // Show empty state

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="task-empty">
                ✦ No tasks found. Add something to your day!
            </div>
        `;

        return;
    }


    // Display tasks

    taskList.innerHTML = tasks.map(function(task) {

        const safeTitle = escapeHTML(task.title);

        const safeId = escapeHTML(task.id);

        const safePriority = ["High", "Medium", "Low"].includes(task.priority)
            ? task.priority
            : "Low";

        const isCompleted = task.status === "Completed";

        return `

            <div class="task-item" data-id="${safeId}">

                <div class="task-info">

                    <input
                        type="checkbox"
                        class="task-check"
                        data-action="toggle"
                        aria-label="Mark ${safeTitle} completed"
                        ${isCompleted ? "checked" : ""}
                    >

                    <div>

                        <h4 class="${isCompleted ? "completed" : ""}">
                            ${safeTitle}
                        </h4>

                        <small>${escapeHTML(task.status)}</small>

                    </div>

                </div>


                <span class="priority ${safePriority}">
                    ${safePriority}
                </span>


                <div class="task-actions">

                    <button
                        type="button"
                        data-action="edit">
                        Edit
                    </button>

                    <button
                        type="button"
                        data-action="delete">
                        Delete
                    </button>

                </div>

            </div>

        `;

    }).join("");

}
