// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

// STEP 1: Display tasks on the DOM
function displayTasks(tasksToDisplay) {
  // Get the container where tasks will be displayed
  const container = document.getElementById("tasksContainer");
  
  // Clear existing tasks from the DOM
  container.innerHTML = "";
  
  // Loop through each task and create a DOM element
  tasksToDisplay.forEach(task => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";
    
    // Set the background color based on priority
    if (task.priority == 1) {
      taskDiv.style.backgroundColor = "red";
    } else {
      taskDiv.style.backgroundColor = "grey";
    }
    
    taskDiv.style.color = "white";
    taskDiv.style.padding = "15px";
    taskDiv.style.margin = "10px 0";
    taskDiv.style.textAlign = "center";
    
    taskDiv.textContent = task.description;
    container.appendChild(taskDiv);
  });
}

// STEP 2: Add a new task
function addItem() {
  // 1- Create a new task
  const newTask = {};

  // 2- Set the description from the text field
  const descriptionInput = document.getElementById("description");
  newTask.description = descriptionInput.value;

  // 3- Set the priority from select field
  const prioritySelect = document.getElementById("priority");
  newTask.priority = parseInt(prioritySelect.value);
  
  // 4- Add the new object to the array
  tasks.push(newTask);

  // 5- Clear the input field
  descriptionInput.value = "";
  
  // 6- Update the DOM by calling displayTasks
  displayTasks(tasks);

  console.log(tasks);
}

// STEP 3: Filter functions

// Show only important tasks (priority = 1)
function showImportantTasks() {
  const importantTasks = tasks.filter(task => task.priority === 1);
  displayTasks(importantTasks);
}

// Show only not important tasks (priority = 0)
function showNotImportantTasks() {
  const notImportantTasks = tasks.filter(task => task.priority === 0);
  displayTasks(notImportantTasks);
}

// Show all tasks
function showAllTasks() {
  displayTasks(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// Run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

// Add event listeners for filter buttons
let showImportantButton = document.getElementById("showImportant");
showImportantButton.addEventListener("click", showImportantTasks);

let showNotImportantButton = document.getElementById("showNotImportant");
showNotImportantButton.addEventListener("click", showNotImportantTasks);

let showAllButton = document.getElementById("showAll");
showAllButton.addEventListener("click", showAllTasks);
