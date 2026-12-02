const STORAGE_KEY = "ordi_schedule";

const scheduleForm = document.getElementById("scheduleForm");
const activityForm = document.getElementById("activityForm");
const scheduleList = document.getElementById("scheduleList");
const addScheduleBtn = document.getElementById("addScheduleBtn");
const cancelScheduleBtn = document.getElementById("cancelScheduleBtn");
const activityTitle = document.getElementById("activityTitle");
const activityCategory = document.getElementById("activityCategory");
const startTime = document.getElementById("startTime");
const endTime = document.getElementById("endTime");

let activities = [];

function saveActivities() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
}

function loadActivities() {
    const savedActivities = localStorage.getItem(STORAGE_KEY);

    if (!savedActivities) {
        return [];
    }

    try {
        const parsedActivities = JSON.parse(savedActivities);
        return Array.isArray(parsedActivities) ? parsedActivities : [];
    } catch (error) {
        console.error("Unable to read saved schedule:", error);
        return [];
    }
}

function renderSchedule() {
    scheduleList.innerHTML = "";

    if (activities.length === 0) {
        scheduleList.innerHTML = `
            <div class="schedule-empty">
                <span>◷</span>
                <p>Your schedule is waiting.</p>
            </div>
        `;
        return;
    }

    activities.sort(function(first, second) {
        return first.startTime.localeCompare(second.startTime);
    });

    activities.forEach(function(activity) {
        const activityItem = document.createElement("div");
        const activityInfo = document.createElement("div");
        const title = document.createElement("h3");
        const details = document.createElement("p");
        const deleteButton = document.createElement("button");

        activityItem.className = "schedule-item";
        activityInfo.className = "schedule-info";
        title.textContent = activity.title;
        details.textContent = `${activity.startTime} - ${activity.endTime} · ${activity.category}`;
        deleteButton.type = "button";
        deleteButton.className = "text-button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = activity.id;

        activityInfo.appendChild(title);
        activityInfo.appendChild(details);
        activityItem.appendChild(activityInfo);
        activityItem.appendChild(deleteButton);
        scheduleList.appendChild(activityItem);
    });
}

addScheduleBtn.addEventListener("click", function() {
    scheduleForm.hidden = false;
    activityTitle.focus();
});

cancelScheduleBtn.addEventListener("click", function() {
    activityForm.reset();
    scheduleForm.hidden = true;
});

activityForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = activityTitle.value.trim();

    if (!title) {
        alert("Please enter an activity name.");
        activityTitle.focus();
        return;
    }

    if (endTime.value <= startTime.value) {
        alert("End time must be after start time.");
        return;
    }

    activities.push({
        id: crypto.randomUUID(),
        title: title,
        category: activityCategory.value,
        startTime: startTime.value,
        endTime: endTime.value
    });

    saveActivities();
    renderSchedule();
    activityForm.reset();
    scheduleForm.hidden = true;
});

scheduleList.addEventListener("click", function(event) {
    const deleteButton = event.target.closest("button[data-id]");

    if (!deleteButton) {
        return;
    }

    activities = activities.filter(function(activity) {
        return activity.id !== deleteButton.dataset.id;
    });

    saveActivities();
    renderSchedule();
});

activities = loadActivities();
renderSchedule();