const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let count = 0;

function updateCounter() {
    taskCount.textContent = count;
}

addBtn.addEventListener("click", () => {

    let taskValue = taskInput.value.trim();

    // Validation
    if(taskValue === ""){
        alert("Please enter a task");
        return;
    }

    // Create Task Container
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    // Create Task Text
    const taskText = document.createElement("span");
    taskText.textContent = taskValue;

    // Buttons Container
    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("buttons");

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.classList.add("complete-btn");

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Complete Task
    completeBtn.addEventListener("click", () => {
        taskText.classList.toggle("completed");
    });

    // Delete Task
    deleteBtn.addEventListener("click", () => {
        taskDiv.remove();
        count--;
        updateCounter();
    });

    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(deleteBtn);

    taskDiv.appendChild(taskText);
    taskDiv.appendChild(buttonDiv);

    taskList.appendChild(taskDiv);

    count++;
    updateCounter();

    // Clear Input
    taskInput.value = "";
});