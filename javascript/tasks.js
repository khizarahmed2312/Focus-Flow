let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

/* =========================
   SAVE TASKS
========================= */

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* =========================
   UPDATE STATS
========================= */

function updateStats() {

    const completed =
        tasks.filter(task => task.done).length;

    const pending =
        tasks.length - completed;

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("completedTasks").textContent =
        completed;

    document.getElementById("pendingTasks").textContent =
        pending;

    document.getElementById("completionRate").textContent =
        tasks.length
            ? Math.round((completed / tasks.length) * 100) + "%"
            : "0%";
}

/* =========================
   RENDER TASKS
========================= */

function renderTasks() {

    taskList.innerHTML = "";

    /* EMPTY STATE */

    if (tasks.length === 0) {

        taskList.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">
                    📋
                </div>

                <h3>No Tasks Yet</h3>

                <p>
                    Add your first task using the panel
                    on the right.
                </p>

            </div>
        `;

        updateStats();
        return;
    }

    /* TASK LIST */

    tasks.forEach((task, index) => {

        taskList.innerHTML += `

            <div class="task-item">

                <div class="task-left">

                    <input
                        type="checkbox"
                        ${task.done ? "checked" : ""}
                        onchange="toggleTask(${index})"
                    >

                    <div>

                        <div class="task-title ${task.done ? "completed" : ""}">
                            ${task.title}
                        </div>

                        <div class="task-priority ${task.priority.toLowerCase()}">
                            ${task.priority}
                        </div>

                    </div>

                </div>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${index})"
                >
                    Delete
                </button>

            </div>

        `;
    });

    updateStats();
}

/* =========================
   ADD TASK
========================= */

function addTask() {

    const title =
        document.getElementById("taskTitle").value.trim();

    const priority =
        document.getElementById("taskPriority").value;

    if (!title) {
        alert("Please enter a task title");
        return;
    }

    tasks.push({

        title: title,
        priority: priority,
        done: false

    });

    saveTasks();
    renderTasks();

    document.getElementById("taskTitle").value = "";
}

/* =========================
   COMPLETE TASK
========================= */

function toggleTask(index) {

    tasks[index].done =
        !tasks[index].done;

    saveTasks();
    renderTasks();
}

/* =========================
   DELETE TASK
========================= */

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

/* =========================
   EVENT LISTENERS
========================= */

document
    .getElementById("addTaskBtn")
    .addEventListener("click", addTask);

document
    .getElementById("taskTitle")
    .addEventListener("keypress", function (e) {

        if (e.key === "Enter") {
            addTask();
        }

    });

/* =========================
   INITIAL RENDER
========================= */

renderTasks();