function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a valid task!");
        return;
    }

    let listItem = document.createElement("li");
    let taskSpan = document.createElement("span");
    taskSpan.classList.add("task-text");
    taskSpan.textContent = taskText;

    let doneButton = document.createElement("button");
    doneButton.textContent = "Done";
    doneButton.setAttribute("onclick", "markComplete(this)");

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("onclick", "deleteTask(this)");

    listItem.appendChild(taskSpan);
    listItem.appendChild(doneButton);
    listItem.appendChild(deleteButton);
    document.getElementById("taskList").appendChild(listItem);

    taskInput.value = "";
}

function markComplete(button) {
    let listItem = button.parentElement;
    listItem.classList.toggle("completed");
}

function deleteTask(button) {
    let listItem = button.parentElement;
    let taskText = listItem.querySelector(".task-text").textContent;

    alert(`You are about to delete the task: "${taskText}".`);
    listItem.remove();
}
