const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

const searchInput = document.getElementById("searchInput");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

// Get saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Search tasks while typing
searchInput.addEventListener("input", displayTasks);


// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    // Save tasks in localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Clear input
    taskInput.value = "";

    // Display tasks
    displayTasks();
}


// Function to display tasks
function displayTasks() {

    // Clear existing list
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    tasks.forEach(function(task, index) {

        // Search filter
        if (!task.text.toLowerCase().includes(searchText)) {
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.className = "task";

        // Create task text
        const span = document.createElement("span");
        span.textContent = task.text;

        // Show completed style
        if (task.completed) {
            span.classList.add("completed");
        }


        // Complete / Uncomplete task
        span.addEventListener("click", function() {

            tasks[index].completed = !tasks[index].completed;

            // Save updated task
            localStorage.setItem("tasks", JSON.stringify(tasks));

            displayTasks();
        });


        // Create Edit button
        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {

            const newTask = prompt(
                "Edit your task:",
                task.text
            );

            if (newTask !== null && newTask.trim() !== "") {

                tasks[index].text = newTask.trim();

                // Save updated task
                localStorage.setItem(
                    "tasks",
                    JSON.stringify(tasks)
                );

                displayTasks();
            }
        });


        // Create Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks.splice(index, 1);

            // Save updated tasks
            localStorage.setItem(
                "tasks",
                JSON.stringify(tasks)
            );

            displayTasks();
        });


        // Add elements to list item
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        // Add list item to task list
        taskList.appendChild(li);
    });


    // Total tasks
    taskCount.textContent = tasks.length;


    // Count completed tasks
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    completedCount.textContent = completed;


    // Count pending tasks
    const pending = tasks.length - completed;

    pendingCount.textContent = pending;
}


// Display saved tasks when page loads
displayTasks();
