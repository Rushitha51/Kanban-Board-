let taskCounter = 0;
function addTask(columnId) {
    let input = document.getElementById(columnId + "-input");
    let text = input.value.trim();
    if (text === "") return;
    let task = document.createElement("div");
    task.className = "task";
    task.draggable = true;
    task.id = "task-" + taskCounter++;
    task.ondragstart = drag;
    task.innerHTML = `
        <span>{text}</span>
        <button onclick="this.parentElement.remove()">X</button>
    `;
    document.getElementById(columnId).appendChild(task);
    input.value = "";
}
function allowDrop(event) {
    event.preventDefault();
}
function drag(event) {
    event.dataTransfer.setData("text", event.target.id);
}
function drop(event) {
    event.preventDefault();
    let id = event.dataTransfer.getData("text");
    let task = document.getElementById(id);
    event.target.appendChild(task);
}
