function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    document.getElementById("taskList").appendChild(li);

    let countElement = document.getElementById("count");
    let currentCount = parseInt(countElement.textContent);
    countElement.textContent = currentCount + 1;

    input.value = "";
}
s