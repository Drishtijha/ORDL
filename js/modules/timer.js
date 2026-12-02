
const TIMER_DURATION = 25 * 60;

const SESSION_STORAGE_KEY = "ordi_focus_sessions";

let remainingTime = TIMER_DURATION;
let timerInterval = null;
let isRunning = false;


// Get saved focus sessions
function getSavedSessions() {

    const savedData = localStorage.getItem(SESSION_STORAGE_KEY);

    if (!savedData) {
        return [];
    }

    try {

        const sessions = JSON.parse(savedData);

        return Array.isArray(sessions) ? sessions : [];

    } catch (error) {

        console.error("Unable to read focus sessions:", error);

        return [];
    }
}


// Save focus sessions
function saveSessions(sessions) {

    localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(sessions)
    );

}


// Format seconds into MM:SS
function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

}


// Update timer display
function updateTimerDisplay(display) {

    display.textContent = formatTime(remainingTime);

    const timerCircle = display.closest(".timer-circle");

    if (timerCircle) {
        const progress = ((TIMER_DURATION - remainingTime) / TIMER_DURATION) * 100;
        timerCircle.style.setProperty("--timer-progress", `${progress}%`);
    }

}


// Save a completed focus session
function saveCompletedSession() {

    const sessions = getSavedSessions();

    const newSession = {

        id: crypto.randomUUID(),

        duration: TIMER_DURATION / 60,

        completedAt: new Date().toISOString()

    };

    sessions.push(newSession);

    saveSessions(sessions);

    window.dispatchEvent(new Event("focus-session-complete"));

}


// Stop the timer
function stopTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

}


// Complete the focus session
function completeTimer(display, startButton) {

    stopTimer();

    saveCompletedSession();

    remainingTime = TIMER_DURATION;

    updateTimerDisplay(display);

    startButton.textContent = "Start focusing →";

}


// Start the timer
function startTimer(display, startButton) {

    if (isRunning) {
        return;
    }

    isRunning = true;

    startButton.textContent = "Pause";

    timerInterval = setInterval(function() {

        remainingTime--;

        updateTimerDisplay(display);

        if (remainingTime <= 0) {

            completeTimer(display, startButton);

        }

    }, 1000);

}


// Pause the timer
function pauseTimer(startButton) {

    stopTimer();

    startButton.textContent = "Resume";

}


// Reset the timer
function resetTimer(display, startButton) {

    stopTimer();

    remainingTime = TIMER_DURATION;

    updateTimerDisplay(display);

    startButton.textContent = "Start focusing →";

}


// Initialize timer
export function initTimer() {

    const display = document.querySelector(".timer-circle h2");

    const startButton = document.querySelector(".timer-button");

    if (!display || !startButton) {

        console.error("Timer elements not found!");

        return;
    }

    // Create reset button
    let resetButton = document.querySelector(".timer-reset-button");

    if (!resetButton) {

        resetButton = document.createElement("button");

        resetButton.type = "button";

        resetButton.className = "timer-reset-button";

        resetButton.textContent = "Reset";

        startButton.insertAdjacentElement("afterend", resetButton);

    }

    updateTimerDisplay(display);

    // Start or pause timer
    startButton.addEventListener("click", function() {

        if (isRunning) {

            pauseTimer(startButton);

        } else {

            startTimer(display, startButton);

        }

    });

    // Reset timer
    resetButton.addEventListener("click", function() {

        resetTimer(display, startButton);

    });

}


// Get focus statistics
export function getFocusStats() {

    const sessions = getSavedSessions();

    const totalMinutes = sessions.reduce(function(total, session) {

        return total + session.duration;

    }, 0);

    const today = new Date().toDateString();

    const todayMinutes = sessions.reduce(function(total, session) {

        const sessionDate = new Date(session.completedAt).toDateString();

        if (sessionDate === today) {

            return total + session.duration;

        }

        return total;

    }, 0);

    return {

        totalMinutes,

        todayMinutes,

        completedSessions: sessions.length

    };

}
