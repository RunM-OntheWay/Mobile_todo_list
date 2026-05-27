// Get elements from the HTML
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const taskSummary = document.getElementById("taskSummary");
const clearCompletedButton = document.getElementById("clearCompletedButton");
const filterButtons = document.querySelectorAll(".filter-button");

let tasks = loadTasks();
let currentFilter = "all";

// Register the service worker so the app can work offline after hosting.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker.register("sw.js").catch(function(error) {
      console.log("Service worker registration failed:", error);
    });
  });
}

// Run this function when the button is clicked
addTaskButton.addEventListener("click", addTask);

// Also allow the user to press Enter to add a task
taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

clearCompletedButton.addEventListener("click", function() {
  // Keep only tasks that are not completed.
  tasks = tasks.filter(function(task) {
    return !task.completed;
  });

  saveAndRender();
});

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    // Store the selected filter and update the active button style.
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function(filterButton) {
      filterButton.classList.remove("active");
    });

    button.classList.add("active");
    renderTasks();
  });
});

function addTask() {
  // Get the text from the input box
  const taskText = taskInput.value.trim();

  // Stop if the input is empty
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false
  });

  saveAndRender();

  // Clear the input box
  taskInput.value = "";
}

function renderTasks() {
  taskList.innerHTML = "";

  const visibleTasks = tasks.filter(function(task) {
    // Only show tasks that match the selected filter.
    if (currentFilter === "active") {
      return !task.completed;
    }

    if (currentFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  visibleTasks.forEach(function(task) {
    // Create a new list item
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    // Create the task text
    const taskSpan = document.createElement("span");
    taskSpan.textContent = task.text;
    taskSpan.className = "task-text";

    if (task.completed) {
      taskSpan.classList.add("completed");
    }

    // When task text is clicked, mark it as completed
    taskSpan.addEventListener("click", function() {
      task.completed = !task.completed;
      saveAndRender();
    });

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "button-group";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-button";

    editButton.addEventListener("click", function() {
      const updatedText = prompt("Edit task:", task.text);

      if (updatedText === null) {
        return;
      }

      const trimmedText = updatedText.trim();

      if (trimmedText === "") {
        alert("Task text cannot be empty.");
        return;
      }

      task.text = trimmedText;
      saveAndRender();
    });

    // Create the delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    // When delete button is clicked, remove the task
    deleteButton.addEventListener("click", function() {
      tasks = tasks.filter(function(savedTask) {
        return savedTask.id !== task.id;
      });

      saveAndRender();
    });

    buttonGroup.appendChild(editButton);
    buttonGroup.appendChild(deleteButton);

    // Put the task text and buttons inside the list item
    listItem.appendChild(taskSpan);
    listItem.appendChild(buttonGroup);

    // Add the list item to the page
    taskList.appendChild(listItem);
  });

  updateSummary();
}

function updateSummary() {
  // Show a quick count below the list.
  const activeCount = tasks.filter(function(task) {
    return !task.completed;
  }).length;

  const completedCount = tasks.length - activeCount;

  if (tasks.length === 0) {
    taskSummary.textContent = "No tasks yet.";
  } else {
    taskSummary.textContent = activeCount + " active, " + completedCount + " completed";
  }

  clearCompletedButton.disabled = completedCount === 0;
}

function saveAndRender() {
  // Save tasks in this browser, then redraw the list.
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function loadTasks() {
  // Load saved tasks when the page opens.
  const savedTasks = localStorage.getItem("tasks");

  if (!savedTasks) {
    return [];
  }

  try {
    return JSON.parse(savedTasks);
  } catch (error) {
    return [];
  }
}

renderTasks();
